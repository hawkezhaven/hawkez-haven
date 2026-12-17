import { useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Heart, Scale, Sparkles } from "lucide-react";

const truthHits = [
  {
    number: "01",
    heading: "A new trend is not a welfare upgrade just because it's trending.",
    message: "If a new trend comes along, don't assume it's an improvement. Above all, don't make the horse pay the price for someone's experiment.",
  },
  {
    number: "02",
    heading: "When a horse is frightened, understanding is owed. Space is owed. The willingness to step back is ours to give.",
    message: "Fear is not a challenge to win. Pause, listen, look for the reason and give the horse room to feel safe again.",
  },
  {
    number: "03",
    heading: "They helped build our world. The least we can do is respect theirs.",
    message: "Horses have carried people, worked alongside us and served through generations. Their worth was never limited to what they could do for us.",
  },
  {
    number: "04",
    heading: "Question everything. Learn constantly. But don't fix what isn't broken.",
    message: "Experience matters. Evidence matters. The horse matters most.",
  },
  {
    number: "05",
    heading: "A horse is not difficult simply because they don't understand what we're asking.",
    message: "Sometimes the human needs to become better at listening, explaining and understanding.",
  },
];

export default function HallOfRespectPage() {
  useEffect(() => {
    document.title = "The Horses' Hall of Respect | Hawkez Haven – Second Chances";
    const description = "The Hawkez Haven Hall of Respect: a tribute to the horses who helped shape our world, and a call for thoughtful, evidence-led horsemanship that puts welfare first.";
    let meta = document.querySelector('meta[name="description"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.setAttribute("name", "description");
      document.head.appendChild(meta);
    }
    meta.setAttribute("content", description);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement("link");
      canonical.setAttribute("rel", "canonical");
      document.head.appendChild(canonical);
    }
    canonical.setAttribute("href", "https://hawkezhaven.org/hall-of-respect");
  }, []);

  return (
    <div className="bg-[#f5f0e8] text-[#1a1a18]">
      <section className="bg-[#1a1a18] text-[#f5f0e8] py-24 md:py-32">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[#d4ad43]">
            <span className="h-px w-8 bg-[#d4ad43]" />
            <span className="text-xs tracking-[.18em] uppercase">Hawkez Haven — Second Chances</span>
          </div>
          <h1 className="mt-7 max-w-4xl font-serif text-5xl md:text-7xl leading-[1.05]">
            The Horses' <span className="text-[#d4ad43]">Hall of Respect.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-lg md:text-xl leading-relaxed text-[#f5f0e8]/75">
            A place for the truths worth saying, the questions worth asking and the horses who deserve to be heard — not as possessions, tools or expectations, but as living beings.
          </p>
          <p className="mt-8 text-sm tracking-[.16em] uppercase text-[#d4ad43]">Welfare · Understanding · Respect</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="max-w-3xl mx-auto text-center">
          <Heart className="mx-auto text-[#b8922a]" size={34} strokeWidth={1.5} />
          <p className="mt-5 text-xs tracking-[.18em] uppercase text-[#8c6e1e] font-semibold">A legacy we should never take for granted</p>
          <h2 className="mt-4 font-serif text-4xl md:text-5xl leading-tight">They helped build our world.</h2>
          <p className="mt-3 font-serif text-3xl md:text-4xl text-[#8c6e1e]">The least we can do is respect theirs.</p>
          <p className="mt-7 text-[#4a4a42] leading-relaxed">
            Before engines and modern machinery, horses helped plough the fields that grew our food. They carried harvests and supplies to the people who needed them, transported the sick and injured, and carried the dead to their final resting places. They moved people and goods, connected communities and helped shape everyday life.
          </p>
          <p className="mt-5 text-[#4a4a42] leading-relaxed">
            In wartime, horses carried soldiers, weapons, equipment and provisions across exhausting distances and brutal terrain. Many suffered terribly and died in service. Their contribution was immense, even when the cost to them was heartbreaking.
          </p>
          <p className="mt-5 text-[#4a4a42] leading-relaxed">
            Their history was not always kind, and we should never pretend it was. But we can honour what they gave by doing better with what we know now. We have more knowledge, more choices and more responsibility than ever. Progress should mean a better life for the horse — not another experiment at their expense.
          </p>
          <p className="mt-7 font-serif text-2xl text-[#1a1a18]">
            Their worth was never just what they could carry, pull, win or provide.
          </p>
        </div>
      </section>

      <section className="bg-[#ede5d4] py-16 md:py-24">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 text-[#8c6e1e]">
              <span className="h-px w-8 bg-[#b8922a]" />
              <p className="text-xs tracking-[.18em] uppercase font-semibold">The Hawkez Haven Truth Hits</p>
            </div>
            <h2 className="mt-4 font-serif text-4xl md:text-5xl">A few things worth remembering.</h2>
            <p className="mt-5 text-[#4a4a42] leading-relaxed">
              Not here to pick fights or follow crowds. Just reminders to keep the horse at the centre of every decision.
            </p>
          </div>
          <div className="mt-10 grid md:grid-cols-2 gap-6">
            {truthHits.map((hit) => (
              <article key={hit.number} className="rounded-3xl border border-[#d8cbaa] bg-[#1a1a18] text-[#f5f0e8] p-7 md:p-9 shadow-sm">
                <p className="text-xs tracking-[.2em] uppercase text-[#d4ad43]">Truth hit · {hit.number}</p>
                <h3 className="mt-5 font-serif text-3xl md:text-4xl leading-tight">{hit.heading}</h3>
                <p className="mt-5 text-sm md:text-base leading-relaxed text-[#f5f0e8]/70">{hit.message}</p>
                <div className="mt-7 h-px bg-[#d4ad43]/40" />
                <p className="mt-4 text-[.65rem] tracking-[.18em] uppercase text-[#d4ad43]">Hawkez Haven — Second Chances</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid md:grid-cols-[.8fr_1.2fr] gap-10 items-start">
          <div>
            <Scale className="text-[#b8922a]" size={34} strokeWidth={1.5} />
            <p className="mt-5 text-xs tracking-[.18em] uppercase text-[#8c6e1e] font-semibold">What respect looks like</p>
            <h2 className="mt-3 font-serif text-4xl md:text-5xl">Listen before you label.</h2>
          </div>
          <div className="space-y-5 text-[#4a4a42] leading-relaxed">
            <p>Respect means noticing when a horse is worried, uncomfortable, confused or asking for space. It means considering pain, health, history and environment rather than rushing to judgement.</p>
            <p>It means being willing to learn, to question our habits and to change when a better, safer and kinder approach is supported by evidence. It also means recognising that new does not automatically mean better, and traditional does not automatically mean right.</p>
            <p>We don't need to agree on every method to agree on this: the horse's welfare must come first.</p>
          </div>
        </div>
      </section>

      <section className="bg-[#1a1a18] text-[#f5f0e8] py-16 md:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="mx-auto text-[#d4ad43]" size={32} strokeWidth={1.5} />
          <h2 className="mt-5 font-serif text-4xl md:text-5xl">Education isn't brainwashing.</h2>
          <p className="mt-6 max-w-3xl mx-auto text-lg leading-relaxed text-[#f5f0e8]/75">
            Teaching the next generation empathy, responsibility, safe handling and respect for horses is how we help create a better generation of horse people.
          </p>
          <p className="mt-7 font-serif text-2xl text-[#d4ad43]">Connection Before Correction.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-4">
            <Link to="/education" className="inline-flex items-center gap-2 rounded-full bg-[#b8922a] px-7 py-3 text-sm font-medium text-white hover:bg-[#8c6e1e] transition-colors">Explore Education <ArrowRight size={16} /></Link>
            <Link to="/horses" className="inline-flex items-center gap-2 rounded-full border border-[#d4ad43]/60 px-7 py-3 text-sm font-medium text-[#f5f0e8] hover:bg-white/10 transition-colors">Meet Our Horses <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </div>
  );
}
