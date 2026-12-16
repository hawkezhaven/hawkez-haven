"use node";
// Server-side PayPal Orders API integration and paid gift-certificate delivery.
// PayPal secrets and Resend API key remain server-side.

import escapeHtml from "escape-html";
import { action } from "./_generated/server";
import { ConvexError, v } from "convex/values";

const CLIENT_ID = "BAAq9wz-L1cOmxowQLyBTXr8i8x-rjnemjD-jCt2p2wad_EL5WCMzcUk4bAPgMPQhO1NmEoZJqab7zVsp0";
const PAYPAL_API_BASE = "https://api-m.paypal.com";

async function getAccessToken(): Promise<string> {
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  if (!secret) throw new Error("PAYPAL_CLIENT_SECRET is not configured");
  const credentials = Buffer.from(`${CLIENT_ID}:${secret}`).toString("base64");
  const res = await fetch(`${PAYPAL_API_BASE}/v1/oauth2/token`, {
    method: "POST",
    headers: { Authorization: `Basic ${credentials}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: "grant_type=client_credentials",
  });
  if (!res.ok) throw new Error(`PayPal auth failed: ${res.status} ${await res.text()}`);
  const data = await res.json() as { access_token: string };
  return data.access_token;
}

const giftArgs = {
  amountNzd: v.string(),
  experience: v.string(),
  reference: v.string(),
  recipientName: v.string(),
  recipientEmail: v.string(),
  purchaserName: v.string(),
  purchaserEmail: v.string(),
  message: v.string(),
};

export const createOrder = action({
  args: { amountNzd: v.string(), itemName: v.string() },
  handler: async (_ctx, args): Promise<string> => {
    const amount = Number(args.amountNzd);
    if (!Number.isFinite(amount) || amount < 1 || amount > 10000) {
      throw new ConvexError("Please enter a gift amount between $1 and $10,000 NZD.");
    }
    const token = await getAccessToken();
    const res = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        intent: "CAPTURE",
        purchase_units: [{
          amount: { currency_code: "NZD", value: amount.toFixed(2) },
          description: `Hawkez Haven – ${args.itemName.slice(0, 120)}`,
        }],
        application_context: {
          brand_name: "Hawkez Haven – Second Chances",
          shipping_preference: "NO_SHIPPING",
          user_action: "PAY_NOW",
        },
      }),
    });
    if (!res.ok) throw new Error(`PayPal create order failed: ${res.status} ${await res.text()}`);
    const data = await res.json() as { id: string };
    return data.id;
  },
});

export const captureOrder = action({
  args: { orderId: v.string(), ...giftArgs },
  handler: async (_ctx, args): Promise<{ status: string; emailSent: boolean }> => {
    if (!/^[A-Z0-9-]{8,40}$/.test(args.reference)) throw new ConvexError("Invalid gift reference.");
    if (!args.recipientEmail.includes("@") || !args.purchaserEmail.includes("@")) {
      throw new ConvexError("Please provide valid email addresses for the recipient and purchaser.");
    }
    const allowedExperiences = [
      "Jasper & Onyx — Little Minis",
      "The Horse Pamper Session",
      "Ground Time — Simply Being with Horses",
      "Home Education — Learn, Explore & Unwind",
      "Behind the Rescue",
    ];
    if (!allowedExperiences.includes(args.experience)) throw new ConvexError("That experience is not available as a gift certificate.");
    const amount = Number(args.amountNzd);
    if (!Number.isFinite(amount) || amount < 1 || amount > 10000) throw new ConvexError("Gift amount must be between $1 and $10,000 NZD.");

    const token = await getAccessToken();
    const res = await fetch(`${PAYPAL_API_BASE}/v2/checkout/orders/${encodeURIComponent(args.orderId)}/capture`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    });
    if (!res.ok) throw new Error(`PayPal capture failed: ${res.status} ${await res.text()}`);

    const data = await res.json() as {
      status: string;
      purchase_units?: Array<{ payments?: { captures?: Array<{ status?: string; amount?: { currency_code?: string; value?: string } }> } }>;
    };
    const capture = data.purchase_units?.[0]?.payments?.captures?.[0];
    if (data.status !== "COMPLETED" || capture?.status !== "COMPLETED" ||
        capture.amount?.currency_code !== "NZD" ||
        Number(capture.amount.value) !== Number(amount.toFixed(2))) {
      throw new ConvexError("PayPal has not confirmed the full gift-card payment. No certificate has been sent. Please contact Hawkez Haven if your account was charged.");
    }

    const safe = (value: string) => escapeHtml(value.trim());
    const amountLabel = amount.toFixed(2);
    const experience = safe(args.experience);
    const reference = safe(args.reference);
    const recipientName = safe(args.recipientName);
    const purchaserName = safe(args.purchaserName);
    const message = safe(args.message).replace(/\n/g, "<br>");
    const certificate = `
      <div style="max-width:680px;margin:0 auto;padding:32px;background:#f5f0e8;color:#1a1a18;font-family:Georgia,serif">
        <div style="border:3px solid #b8922a;padding:28px;text-align:center;background:#fbf6eb">
          <p style="margin:0;color:#8c6e1e;letter-spacing:4px;font-size:13px">HAWKEZ HAVEN</p>
          <p style="margin:4px 0 22px;color:#8c6e1e;font-style:italic">Second Chances</p>
          <p style="letter-spacing:5px;font-size:12px;color:#8c6e1e">A GIFT OF EXPERIENCE</p>
          <h1 style="font-size:34px;font-weight:normal;margin:12px 0">${experience}</h1>
          <p style="font-size:19px;margin:12px 0">Especially for <strong>${recipientName}</strong></p>
          <p style="font-size:14px;line-height:1.7">This experience has been gifted and paid for. No additional donation is expected from the recipient.</p>
          <div style="margin:24px auto;padding:14px;border-top:1px solid #b8922a;border-bottom:1px solid #b8922a;max-width:360px">
            <p style="margin:0;font-size:11px;letter-spacing:2px">GIFT CONTRIBUTION</p>
            <p style="font-size:27px;margin:6px 0">$ ${amountLabel} NZD</p>
            <p style="font-size:12px;margin:0">Gift reference: ${reference}</p>
          </div>
          ${message ? `<p style="font-size:15px;line-height:1.7;margin:20px 0"><em>“${message}”</em></p>` : ""}
          <p style="font-size:13px">With love from ${purchaserName}</p>
          <p style="font-size:12px;line-height:1.7;margin-top:26px">Please contact Hawkez Haven to arrange your visit. All experiences must be booked and confirmed in advance and remain subject to availability, participant suitability and the horses’ welfare on the day.</p>
          <p style="font-size:11px;color:#665d50;margin-top:24px">Ashhurst, Manawatū, New Zealand · hawkezhaven.org</p>
        </div>
      </div>`;
    const text = [
      "HAWKEZ HAVEN – SECOND CHANCES",
      "GIFT OF EXPERIENCE",
      `Experience: ${args.experience}`,
      `For: ${args.recipientName}`,
      `Gift contribution: $${amountLabel} NZD`,
      `Reference: ${args.reference}`,
      "This experience has been gifted and paid for. No additional donation is expected from the recipient.",
      args.message ? `Message: ${args.message}` : "",
      `From: ${args.purchaserName}`,
      "",
      "Please contact Hawkez Haven to arrange your visit. All experiences must be booked and confirmed in advance and remain subject to availability, suitability and horse welfare.",
      "hawkezhaven.org",
    ].filter(Boolean).join("\n");

    const resendKey = process.env.RESEND_API_KEY;
    if (!resendKey) throw new Error("RESEND_API_KEY is not configured");
    const from = process.env.RESEND_FROM_EMAIL || "Hawkez Haven <onboarding@resend.dev>";
    const emailRes = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [args.recipientEmail],
        cc: [args.purchaserEmail],
        subject: `Your Hawkez Haven gift experience – ${args.reference}`,
        html: certificate,
        text,
      }),
    });
    if (!emailRes.ok) {
      console.error("Gift certificate email failed:", await emailRes.text());
      throw new ConvexError("Payment was received, but the gift email could not be sent. Please contact Hawkez Haven with your gift reference so we can deliver it.");
    }
    return { status: "COMPLETED", emailSent: true };
  },
});
