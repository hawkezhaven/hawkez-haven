import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle2, Heart, ShieldCheck } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Start a conversation",
    body: "Tell us which horse you are interested in, a little about your experience and the home you can offer. An enquiry is the beginning of a conversation, not a commitment.",
  },
  {
    number: "02",
    title: "Explore suitability",
    body: "We talk through your experience, property, existing horses, support network and what you hope to do together. The individual horse's needs guide the process.",
  },
  {
    number: "03",
    title: "Meet by appointment",
    body: "Arrange a visit and spend time getting to know one another. For homes further away, we may ask for photographs, video or references as part of understanding the proposed home.",
  },
  {
    number: "04",
    title: "Agree the right arrangement",
    body: "If the match is right, the relevant adoption, lease or trial agreement is completed before the horse moves. We will talk through responsibilities and practical arrangements first.",
  },
  {
    number: "05",
    title: "Stay connected",
    body: "Our support does not end when a horse leaves. We want to hear how things are going, and if circumstances change, we expect you to contact us so we can work through the next steps together.",
  },
];

const tiers = [
  {
    name: "Green",
    subtitle: "Companion",
    amount: "$450–$700",
    colour: "bg-[#527b5c]",
    description:
      "Strictly companion or non-ridden horses. This may include seniors or horses whose physical needs or individual circumstances make a non-ridden life the right choice.",
    note: "Companion horses deserve the same standard of care, commitment and thoughtful management as any other horse.",
  },
  {
    name: "Blue",
    subtitle: "Foundation",
    amount: "$1,000–$2,500",
    colour: "bg-[#416f9c]",
    description:
      "Horses with basic foundations who may need continued education, consistency, confidence-building or further development. A suitable home must have the time, experience and support to continue that journey.",
  },
  {
    name: "Gold",
    subtitle: "Performance",
    amount: "$3,000+",
    colour: "bg-[#b8922a]",
    description:
      "More established horses with a greater level of education, experience or demonstrated ability. The individual horse's circumstances and suitability remain central.",
  },
  {
    name: "Heart",
    subtitle: "Special consideration",
    amount: "Individually determined",
    colour: "bg-[#9a6372]",
    description:
      "For horses whose needs or circumstances do not fit neatly within the other categories. Their placement and contribution are considered individually.",
  },
];

export default function AdoptionPage() {
  return (
    <div className="bg-[#f5f0e8] text-[#1a1a18]">
      <section className="bg-[#1a1a18] text-[#f5f0e8] py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[#b8922a]">
            <span className="block h-px w-8 bg-[#b8922a]" />
            <span className="text-[0.65rem] tracking-[0.18em] uppercase font-semibold">
              Adoption · Lease · Trial
            </span>
          </div>
          <h1 className="mt-6 max-w-4xl font-serif text-5xl md:text-7xl leading-[1.05]">
            A second chance. A forever connection.
          </h1>
          <p className="mt-7 max-w-2xl text-lg md:text-xl leading-relaxed text-[#f5f0e8]/75">
            We don't sell horses. We find the right home for them.
          </p>
          <p className="mt-4 max-w-2xl leading-relaxed text-[#f5f0e8]/70">
            Hawkez Haven – Second Chances is a small, volunteer-led horse rescue,
            rehabilitation and rehoming haven in Ashhurst, Manawatū. Care,
            bonding, connection and trust come first. Horses are only considered
            for adoption, lease or trial when Heather has confirmed they are
            ready. There is no rushed rehoming.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <Link
              to="/enquire/adoption"
              className="inline-flex items-center gap-2 rounded-full bg-[#b8922a] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#98751f]"
            >
              Enquire about a horse <ArrowRight size={16} />
            </Link>
            <a
              href="#how-it-works"
              className="inline-flex items-center rounded-full border border-[#f5f0e8]/35 px-7 py-3 text-sm font-semibold text-[#f5f0e8] transition-colors hover:bg-white/10"
            >
              How it works
            </a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl items-center gap-12 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#b8922a]" />
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em]">
              More than a new address
            </p>
          </div>
          <h2 className="max-w-xl font-serif text-4xl leading-tight md:text-5xl">
            The next chapter should honour the journey so far.
          </h2>
          <div className="mt-6 max-w-xl space-y-4 leading-relaxed text-[#4a4a42]">
            <p>
              Every horse who comes through Hawkez Haven arrives with their own
              history. Some have experienced neglect, injury, uncertainty or a
              loss of trust. Their progress is built through time, patience,
              consistency and kindness.
            </p>
            <p>
              That journey continues in their next home. We look beyond what a
              horse can do today and consider what they need to feel safe,
              understood and able to thrive tomorrow.
            </p>
            <p className="font-medium text-[#1a1a18]">
              Finding a home is one thing. Finding the right home changes
              everything.
            </p>
          </div>
        </div>
        <div className="overflow-hidden rounded-3xl border border-[#ddd4be] bg-[#ede5d4]">
          <img
            src="/images/hero-kahu.jpg"
            alt="A Hawkez Haven horse in the paddock"
            className="aspect-[4/3] w-full object-cover"
          />
          <p className="px-5 py-3 text-xs text-[#5b594f]">
            Every horse's story, needs and readiness are considered individually.
          </p>
        </div>
      </section>

      <section className="bg-[#ede5d4] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#b8922a]" />
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em]">
                Horses looking for their person
              </p>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">
              The right match, at the right time.
            </h2>
            <p className="mt-5 leading-relaxed text-[#4a4a42]">
              We only introduce horses here when they have been individually
              assessed and confirmed ready by Hawkez Haven. A horse not appearing
              on this page is not necessarily unavailable forever; it may simply
              mean their rehabilitation or preparation is still continuing.
            </p>
          </div>
          <div className="mt-9 rounded-2xl border border-[#d7cbb3] bg-[#f5f0e8] p-7 md:p-9">
            <div className="flex items-start gap-4">
              <Heart className="mt-1 shrink-0 text-[#b8922a]" size={24} />
              <div>
                <h3 className="font-serif text-2xl">Listings are being carefully reviewed</h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4a4a42]">
                  No horse profiles are being published in this draft. When a
                  horse is ready, their listing will include an honest profile,
                  photographs, age, height, breed, personality, suitable home
                  requirements and the relevant adoption or lease arrangement.
                </p>
                <p className="mt-3 text-sm font-medium text-[#1a1a18]">
                  Please get in touch if you would like to discuss what may be a
                  suitable match.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#b8922a]" />
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em]">
              How it works
            </p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl">
            A considered path from first hello to a new beginning.
          </h2>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-[#ddd4be] bg-white p-7"
            >
              <p className="font-serif text-4xl text-[#b8922a]/55">{step.number}</p>
              <h3 className="mt-3 font-serif text-xl">{step.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-[#4a4a42]">
                {step.body}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#b8922a]" />
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em]">
                Adoption contributions
              </p>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">
              The horse comes first.
            </h2>
            <p className="mt-5 leading-relaxed text-[#4a4a42]">
              Our contribution brackets are guidelines, not fixed sale prices.
              They acknowledge some of the veterinary care, rehabilitation,
              feed and education invested in each horse and help support the
              ongoing work of Hawkez Haven. They are never a measure of a
              horse's worth.
            </p>
            <p className="mt-3 leading-relaxed text-[#4a4a42]">
              Approved applicants can discuss what they are able to contribute
              within the relevant bracket. Placement is based on the best,
              safest and most compatible long-term home — never the highest
              offer.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {tiers.map((tier) => (
              <article
                key={tier.name}
                className="rounded-2xl border border-[#e2dccf] bg-[#fdfcf9] p-7"
              >
                <div className="flex items-center gap-3">
                  <span className={`h-3 w-3 rounded-full ${tier.colour}`} />
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4a4a42]">
                    {tier.name} · {tier.subtitle}
                  </p>
                </div>
                <p className="mt-4 font-serif text-3xl">{tier.amount}</p>
                <p className="mt-4 text-sm leading-relaxed text-[#4a4a42]">
                  {tier.description}
                </p>
                {tier.note && (
                  <p className="mt-4 rounded-xl bg-[#ede5d4] p-4 text-xs leading-relaxed text-[#4a4a42]">
                    {tier.note}
                  </p>
                )}
              </article>
            ))}
          </div>
          <p className="mt-6 max-w-3xl text-xs leading-relaxed text-[#686458]">
            Each horse's category and contribution are set by Hawkez Haven and
            may vary. A contribution does not purchase priority or override the
            suitability process. All placements remain subject to approval and
            a written agreement.
          </p>
        </div>
      </section>

      <section className="bg-[#ede5d4] py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="mb-4 flex items-center gap-3">
              <span className="h-px w-8 bg-[#b8922a]" />
              <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em]">
                Lease and trial
              </p>
            </div>
            <h2 className="font-serif text-4xl md:text-5xl">
              Different pathways. The same care and commitment.
            </h2>
            <p className="mt-5 leading-relaxed text-[#4a4a42]">
              Adoption is not the only way to build a partnership. Where it is
              appropriate for the individual horse, a lease or supported trial
              may be considered.
            </p>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-[#d7cbb3] bg-[#f5f0e8] p-8">
              <h3 className="font-serif text-2xl">Lease</h3>
              <p className="mt-2 text-sm font-semibold text-[#8a6b1c]">
                No lease fee
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4a4a42]">
                A lease is considered only where it suits the horse and the
                proposed arrangement. A written contract is required. Unless
                otherwise agreed in writing, the lessee is responsible for
                routine hoof care, worming and agreed grazing fees, as well as
                meeting the horse's day-to-day welfare needs.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4a4a42]">
                Responsibilities, veterinary arrangements, emergency decisions,
                duration and return arrangements must all be agreed before the
                horse moves.
              </p>
            </article>
            <article className="rounded-2xl border border-[#d7cbb3] bg-[#f5f0e8] p-8">
              <h3 className="font-serif text-2xl">Four-week trial</h3>
              <p className="mt-2 text-sm font-semibold text-[#8a6b1c]">
                A supported opportunity to assess the match
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4a4a42]">
                A four-week trial may be considered when appropriate. A written
                trial agreement must be signed, and the horse remains the
                property of Hawkez Haven throughout the trial.
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#4a4a42]">
                Delivery or collection is arranged between both parties in
                advance. The agreement will set out care responsibilities,
                communication expectations and how the horse will return if the
                match is not right.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="h-px w-8 bg-[#b8922a]" />
            <p className="text-[0.65rem] font-semibold uppercase tracking-[0.18em]">
              Our commitment
            </p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl">
            A Hawkez Haven horse always has a way home.
          </h2>
          <p className="mt-5 leading-relaxed text-[#4a4a42]">
            Life can change. If an adopter or lessee can no longer keep a horse,
            we ask them to contact Hawkez Haven before making other
            arrangements. Our agreements provide Hawkez Haven with the first
            opportunity to take the horse back, so we can help protect their
            future and welfare.
          </p>
          <p className="mt-4 leading-relaxed text-[#4a4a42]">
            This is not a judgement. It is part of the commitment we make to
            every horse who comes through our gates.
          </p>
        </div>
        <div className="rounded-3xl border border-[#ddd4be] bg-white p-8 md:p-10">
          <ShieldCheck className="text-[#b8922a]" size={32} />
          <h3 className="mt-5 font-serif text-2xl">A few important things to know</h3>
          <ul className="mt-5 space-y-4 text-sm leading-relaxed text-[#4a4a42]">
            {[
              "Every enquiry is assessed individually against the needs of the horse.",
              "Beginners and younger riders are considered individually; lessons or supported experiences may be recommended where appropriate.",
              "Visits are by appointment only.",
              "Homes outside the local area may be asked for photographs, video and references.",
              "The written agreement for each arrangement sets out the responsibilities and return process.",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3">
                <CheckCircle2 className="mt-0.5 shrink-0 text-[#b8922a]" size={18} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-[#1a1a18] py-20 text-[#f5f0e8]">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#b8922a]">
            Hawkez Haven – Second Chances
          </p>
          <h2 className="mt-5 font-serif text-4xl md:text-5xl">
            The right home changes everything.
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-relaxed text-[#f5f0e8]/70">
            If you would like to talk about adoption, leasing or whether a
            particular horse might suit your circumstances, we would love to
            hear from you.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link
              to="/enquire/adoption"
              className="inline-flex items-center gap-2 rounded-full bg-[#b8922a] px-7 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#98751f]"
            >
              Make an enquiry <ArrowRight size={16} />
            </Link>
            <a
              href="mailto:hawkezhaven@gmail.com"
              className="inline-flex items-center rounded-full border border-[#f5f0e8]/35 px-7 py-3 text-sm font-semibold text-[#f5f0e8] transition-colors hover:bg-white/10"
            >
              Email Hawkez Haven
            </a>
          </div>
          <p className="mt-8 text-sm text-[#f5f0e8]/65">
            hawkezhaven@gmail.com · 020 4053 6441
          </p>
          <p className="mt-2 text-xs text-[#f5f0e8]/50">
            117 North Street, Ashhurst · Visits by appointment only
          </p>
        </div>
      </section>
    </div>
  );
}
