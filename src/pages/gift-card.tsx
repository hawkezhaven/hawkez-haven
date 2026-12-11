import { useEffect, useRef, useState } from "react";
import { ArrowRight, CheckCircle, AlertCircle, Heart } from "lucide-react";
import { useAction } from "convex/react";
import { api } from "@/convex/_generated/api.js";
import { PAYPAL_CLIENT_ID } from "@/lib/paypal";

const PRESET_AMOUNTS = [25, 50, 100, 150, 200];
const EXPERIENCES = [
  "Jasper & Onyx — Little Minis",
  "The Horse Pamper Session",
  "Ground Time — Simply Being with Horses",
  "Home Education — Learn, Explore & Unwind",
  "Behind the Rescue",
];

type GiftDetails = {
  amount: number;
  experience: string;
  reference: string;
  recipientName: string;
  recipientEmail: string;
  purchaserName: string;
  purchaserEmail: string;
  message: string;
};

declare global {
  interface Window {
    paypal?: {
      Buttons: (options: {
        createOrder: () => Promise<string>;
        onApprove: (data: { orderID: string }) => Promise<void>;
        onError: (error: unknown) => void;
      }) => { render: (target: HTMLElement) => Promise<void> };
    };
  }
}

function makeReference() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  const now = new Date();
  const date = `${now.getFullYear()}${String(now.getMonth() + 1).padStart(2, "0")}${String(now.getDate()).padStart(2, "0")}`;
  let suffix = "";
  for (let i = 0; i < 6; i += 1) suffix += chars[Math.floor(Math.random() * chars.length)];
  return `HH-GC-${date}-${suffix}`;
}

export default function GiftCardPage() {
  const createOrder = useAction(api.paypal.createOrder);
  const captureOrder = useAction(api.paypal.captureOrder);
  const paypalContainer = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const giftRef = useRef<GiftDetails | null>(null);
  const [amount, setAmount] = useState(100);
  const [custom, setCustom] = useState("");
  const [experience, setExperience] = useState(EXPERIENCES[0]);
  const [recipientName, setRecipientName] = useState("");
  const [recipientEmail, setRecipientEmail] = useState("");
  const [purchaserName, setPurchaserName] = useState("");
  const [purchaserEmail, setPurchaserEmail] = useState("");
  const [message, setMessage] = useState("");
  const [reference] = useState(makeReference);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [complete, setComplete] = useState(false);
  const [flipped, setFlipped] = useState(false);

  const selectedAmount = custom.trim() ? Number(custom) : amount;
  const validAmount = Number.isFinite(selectedAmount) && selectedAmount >= 10 && selectedAmount <= 10000;

  giftRef.current = {
    amount: selectedAmount,
    experience,
    reference,
    recipientName,
    recipientEmail,
    purchaserName,
    purchaserEmail,
    message,
  };

  useEffect(() => {
    const target = paypalContainer.current;
    if (!target) return;
    let cancelled = false;
    const scriptId = "paypal-gift-card-sdk";
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    const renderButtons = () => {
      if (cancelled || !window.paypal || !paypalContainer.current) return;
      paypalContainer.current.innerHTML = "";
      window.paypal.Buttons({
        createOrder: async () => {
          const form = formRef.current;
          if (!form?.reportValidity()) throw new Error("Please complete the gift details first.");
          const gift = giftRef.current;
          if (!gift || !validAmount) throw new Error("Please enter a valid gift amount.");
          setError("");
          const id = await createOrder({
            amountNzd: gift.amount.toFixed(2),
            itemName: `Gift experience: ${gift.experience}`,
          });
          return id;
        },
        onApprove: async (data) => {
          const gift = giftRef.current;
          if (!gift) return;
          setBusy(true);
          setError("");
          try {
            const result = await captureOrder({
              orderId: data.orderID,
              amountNzd: gift.amount.toFixed(2),
              experience: gift.experience,
              reference: gift.reference,
              recipientName: gift.recipientName,
              recipientEmail: gift.recipientEmail,
              purchaserName: gift.purchaserName,
              purchaserEmail: gift.purchaserEmail,
              message: gift.message,
            });
            if (result.status === "COMPLETED" && result.emailSent) setComplete(true);
            else setError("Payment was processed, but the certificate email has not been confirmed. Please contact Hawkez Haven.");
          } catch (err) {
            setError(err instanceof Error ? err.message : "We couldn't complete the gift certificate. Please contact Hawkez Haven before trying another payment.");
          } finally {
            setBusy(false);
          }
        },
        onError: (err) => {
          console.error("PayPal gift checkout error:", err);
          setError("PayPal couldn't complete checkout. Please try again or contact Hawkez Haven.");
        },
      }).render(target).catch((err) => {
        console.error("PayPal button render error:", err);
        setError("PayPal checkout is temporarily unavailable. Please try again shortly.");
      });
    };

    if (window.paypal) {
      renderButtons();
    } else if (script) {
      script.addEventListener("load", renderButtons);
      script.addEventListener("error", () => setError("PayPal checkout couldn't load. Please refresh and try again."));
    } else {
      script = document.createElement("script");
      script.id = scriptId;
      script.src = `https://www.paypal.com/sdk/js?client-id=${PAYPAL_CLIENT_ID}&currency=NZD&intent=capture&components=buttons`;
      script.async = true;
      script.addEventListener("load", renderButtons);
      script.addEventListener("error", () => setError("PayPal checkout couldn't load. Please refresh and try again."));
      document.body.appendChild(script);
    }
    return () => {
      cancelled = true;
    };
  }, [createOrder, captureOrder, validAmount]);

  const FRONT = "/images/hawkez-haven-gift-card-front.png";
  const BACK = "/images/hawkez-haven-gift-card-back.png";

  if (complete) {
    return (
      <main className="min-h-[70vh] bg-[#f4eee3] text-[#17261d] flex items-center justify-center px-4 py-16">
        <section className="max-w-xl w-full rounded-3xl border border-[#b8922a]/50 bg-white p-8 md:p-12 text-center shadow-sm">
          <CheckCircle size={48} className="mx-auto text-[#b8922a] mb-5" />
          <h1 className="font-serif text-3xl">Your gift is on its way!</h1>
          <p className="mt-4 text-sm leading-relaxed">PayPal has confirmed your payment and the electronic gift certificate has been emailed to <strong>{recipientEmail}</strong>, with a copy to you at <strong>{purchaserEmail}</strong>.</p>
          <p className="mt-5 rounded-xl bg-[#f8f0df] p-4 font-mono text-sm">{reference}</p>
          <p className="mt-5 text-sm text-[#4a4a42]">Thank you for helping create another special moment at Hawkez Haven. ❤️</p>
        </section>
      </main>
    );
  }

  return (
    <main className="bg-[#f4eee3] text-[#17261d]">
      <section className="max-w-[1500px] mx-auto px-3 sm:px-5 lg:px-8 py-8 md:py-12">
        <div className="grid lg:grid-cols-[minmax(0,1fr)_420px] gap-7 xl:gap-9 items-start">
          <div className="space-y-6">
            <article className="relative overflow-hidden rounded-[18px] border-2 border-[#b77b28] bg-[#f8f0df] shadow-[0_14px_35px_rgba(35,28,18,.14)]">
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <img src="/images/transparent.webp" alt="" className="w-[58%] max-w-[820px] opacity-[.075]" />
              </div>
              <div className="relative min-h-[250px] flex flex-col px-[4%] py-8">
                <div className="text-center font-serif text-2xl tracking-[.17em] font-semibold">HAWKEZ HAVEN</div>
                <div className="flex-1 flex flex-col items-center justify-center text-center">
                  <h1 className="font-serif text-4xl md:text-6xl tracking-[.12em] leading-tight">GIFT AN EXPERIENCE</h1>
                  <p className="mt-3 max-w-xl text-sm">Give someone a special experience with the horses of Hawkez Haven — a gift with a little heart behind it.</p>
                </div>
                <div className="absolute left-0 right-0 bottom-0 bg-[#0d2b20] text-[#f8f0df] flex flex-wrap items-center justify-center gap-x-5 gap-y-1 px-3 py-3 text-[10px] tracking-wide">
                  <span>♡ Horse Experiences</span><span>♡ Rehabilitation</span><span>♡ Education</span><span>♡ Second Chances</span>
                </div>
              </div>
            </article>

            <article className="rounded-[18px] border-2 border-[#b77b28] bg-[#f8f0df] shadow-[0_14px_35px_rgba(35,28,18,.11)] p-4">
              <div className="max-w-[680px] mx-auto">
                <button type="button" className="w-full" onClick={() => setFlipped(v => !v)} aria-label="Flip gift card preview">
                  <img src={flipped ? BACK : FRONT} alt={flipped ? "Gift card back" : "Gift card front"} className="w-full max-h-[340px] object-contain" />
                </button>
                <p className="text-center mt-3 text-sm text-[#17261d]/80">Tap the card to flip and view both sides.</p>
              </div>
            </article>

            <div className="rounded-2xl bg-white border border-[#ddd4be] p-6 md:p-8">
              <h2 className="font-serif text-2xl">A proper gift, from the heart.</h2>
              <p className="mt-3 text-sm leading-relaxed text-[#4a4a42]">Choose the experience and the amount you'd like to gift. Because these experiences are normally offered by optional donation, you decide what feels right. Your chosen amount is paid by you through PayPal — the recipient won't be asked for another donation at the gate.</p>
              <p className="mt-3 text-sm leading-relaxed text-[#4a4a42]">Every visit must be arranged and confirmed in advance and remains subject to availability, participant suitability and the horses' welfare.</p>
            </div>
          </div>

          <aside className="bg-white rounded-3xl border border-[#ddd4be] shadow-sm p-6 md:p-7 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-6"><Heart className="text-[#b8922a]" size={19} /><h2 className="font-serif text-2xl">Create your gift</h2></div>
            <form ref={formRef} className="space-y-4" onSubmit={e => e.preventDefault()}>
              <div>
                <label htmlFor="experience" className="block text-xs font-medium mb-1.5">Choose an experience *</label>
                <select id="experience" required value={experience} onChange={e => setExperience(e.target.value)} className="w-full px-3 py-2.5 border border-[#dcd6c4] rounded-xl bg-white text-sm">
                  {EXPERIENCES.map(item => <option key={item} value={item}>{item}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium mb-2">Your gift amount (NZD) *</label>
                <div className="flex gap-2 flex-wrap">
                  {PRESET_AMOUNTS.map(a => <button key={a} type="button" onClick={() => { setCustom(""); setAmount(a); }} className={`px-3 py-2 rounded-full border text-sm ${a === amount && !custom ? "bg-[#b8922a] text-white border-transparent" : "bg-white border-[#dcd6c4]"}`}>${a}</button>)}
                  <input aria-label="Custom gift amount in NZD" inputMode="decimal" type="number" min="10" max="10000" step="0.01" value={custom} onChange={e => setCustom(e.target.value)} placeholder="Other $" className="px-3 py-2 border border-[#dcd6c4] rounded-full w-28 text-sm" />
                </div>
                {!validAmount && <p className="mt-2 text-xs text-red-700">Please enter an amount between $10 and $10,000.</p>}
              </div>
              <div className="border-t border-[#eee7d8] pt-4 space-y-3">
                <h3 className="text-sm font-semibold">Who is this gift for?</h3>
                <input required value={recipientName} onChange={e => setRecipientName(e.target.value)} placeholder="Recipient's name" className="w-full px-3 py-2.5 border rounded-xl text-sm" />
                <input required type="email" value={recipientEmail} onChange={e => setRecipientEmail(e.target.value)} placeholder="Recipient's email address" className="w-full px-3 py-2.5 border rounded-xl text-sm" />
              </div>
              <div className="border-t border-[#eee7d8] pt-4 space-y-3">
                <h3 className="text-sm font-semibold">Who's sending it?</h3>
                <input required value={purchaserName} onChange={e => setPurchaserName(e.target.value)} placeholder="Your name" className="w-full px-3 py-2.5 border rounded-xl text-sm" />
                <input required type="email" value={purchaserEmail} onChange={e => setPurchaserEmail(e.target.value)} placeholder="Your email address" className="w-full px-3 py-2.5 border rounded-xl text-sm" />
                <textarea value={message} onChange={e => setMessage(e.target.value)} placeholder="Add a personal message (optional)" rows={3} maxLength={500} className="w-full px-3 py-2.5 border rounded-xl text-sm resize-y" />
              </div>
              <div className="rounded-xl border border-[#ddd4be] bg-[#f8f0df] px-4 py-3">
                <div className="text-xs uppercase tracking-[.12em] text-[#17261d]/60">Gift reference</div>
                <div className="mt-1 font-mono text-sm font-semibold tracking-wider">{reference}</div>
                <div className="mt-1 text-xs text-[#17261d]/60">Your certificate is created after PayPal confirms payment.</div>
              </div>
              {error && <div role="alert" className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 p-3 text-xs text-red-800"><AlertCircle size={16} className="shrink-0" />{error}</div>}
              {busy && <p className="text-sm text-center text-[#4a4a42]">Confirming payment and sending your gift certificate…</p>}
              <div ref={paypalContainer} className={!validAmount ? "opacity-50 pointer-events-none" : ""} />
              <p className="text-[11px] leading-relaxed text-[#6b6254]">By purchasing, you understand that the recipient must contact Hawkez Haven to arrange a booking. No additional donation is expected for the gifted experience. Riding lessons are not included in experience gift cards.</p>
            </form>
          </aside>
        </div>
      </section>
      <section className="bg-[#ebe2d1] py-10">
        <div className="max-w-3xl mx-auto px-4 text-center">
          <h2 className="font-serif text-2xl">A gift with a purpose.</h2>
          <p className="mt-3 text-sm leading-relaxed">Your gift supports the horses of Hawkez Haven through care, rehabilitation, education and second chances.</p>
        </div>
      </section>
    </main>
  );
}
