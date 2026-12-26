import { Link } from "react-router-dom";
import { ArrowRight, Heart, MoveRight } from "lucide-react";

export default function FounderStoryPage() {
  return (
    <main className="bg-[#f5f0e8] text-[#1a1a18]">
      <section className="bg-[#1a1a18] text-[#f5f0e8] py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[#b8922a]">
            <span className="block h-px w-8 bg-[#b8922a]" />
            <span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">The person behind the rescue</span>
          </div>
          <p className="mt-8 text-sm tracking-[0.16em] uppercase text-[#f5f0e8]/55">Founder story</p>
          <h1 className="mt-3 font-serif text-5xl md:text-7xl leading-tight">Heather Hawker</h1>
          <p className="mt-5 text-xl md:text-2xl text-[#b8922a] font-serif italic">A life around horses. A different way of seeing them. A place for second chances.</p>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-[#f5f0e8]/75">Founder of Hawkez Haven – Second Chances. Also known as Heather Rankin and Hawkez.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">Where it began</p>
        <h2 className="mt-4 font-serif text-3xl md:text-4xl leading-tight">Horses have been part of my life for as long as I can remember.</h2>
        <p className="mt-7 text-[#4a4a42] leading-relaxed text-lg">I taught myself to ride from around the age of 11, with help from my older sister. Horses quickly became a constant in my life, and what began with learning to ride grew into years spent riding, caring for and learning from them.</p>
        <p className="mt-5 text-[#4a4a42] leading-relaxed text-lg">Over the years, I found myself involved in many different parts of the horse world. I taught riding lessons, worked around the racetrack and at a stud, and spent time restarting local horses in the Wairarapa and bringing them back into work. Each experience added to what I understood about horses: how they learn, how they communicate, how differently they respond, and how much there is still to learn from every individual.</p>
      </section>

      <section className="bg-[#ede5d4] py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">The horse who changed my perspective</p>
          <h2 className="mt-4 font-serif text-3xl md:text-5xl leading-tight">Then Rip came into my life.</h2>
          <p className="mt-7 text-[#4a4a42] leading-relaxed text-lg">Rip wasn't simply another horse. He challenged the way I thought about horses and opened my eyes to a different way of understanding them. I began to see that what a horse needs is not always more pressure, more training or someone trying to make them fit a particular mould.</p>
          <p className="mt-5 text-[#4a4a42] leading-relaxed text-lg">Sometimes a horse needs someone to stop, listen and look beyond the behaviour in front of them — to see the individual underneath everything they have experienced.</p>
          <p className="mt-5 text-[#4a4a42] leading-relaxed text-lg">Rip taught me how much patience, trust, time and understanding can matter. He changed the questions I asked and the way I approached horses. Their individual needs, experiences and wellbeing had to come first. That lesson became part of the foundation of Hawkez Haven.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">How Hawkez Haven grew</p>
        <h2 className="mt-4 font-serif text-3xl md:text-5xl leading-tight">A second chance has to mean more than a change of address.</h2>
        <p className="mt-7 text-[#4a4a42] leading-relaxed text-lg">The experiences I had gathered over the years, and what Rip taught me, came together in Hawkez Haven – Second Chances. I wanted the rescue to be a place where a horse could be met as an individual, where their history and needs mattered, and where recovery was not forced to fit somebody else's timetable.</p>
        <p className="mt-5 text-[#4a4a42] leading-relaxed text-lg">For me, rescue is not simply about moving a horse out of a difficult situation. It is about taking responsibility for what comes next: understanding the horse, addressing their physical and emotional wellbeing, allowing time for rehabilitation, and making careful decisions about their future. Some horses need a new home when they are ready. Others need a different arrangement, ongoing care or simply the security of staying where they are.</p>
        <p className="mt-5 text-[#4a4a42] leading-relaxed text-lg">That is why Hawkez Haven's approach is welfare-first. No two horses have the same story, and no single pathway is right for every horse. The horse in front of us has to matter more than a timetable, an expectation or an easy answer.</p>
      </section>

      <section className="bg-[#1a1a18] text-[#f5f0e8] py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[#b8922a]">
            <Heart size={17} />
            <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">What guides the work</p>
          </div>
          <h2 className="mt-5 font-serif text-3xl md:text-5xl leading-tight">Connection before correction.</h2>
          <div className="mt-8 grid md:grid-cols-2 gap-8 text-[#f5f0e8]/75 leading-relaxed">
            <p>Patience before pressure. Understanding before judgement. Progress over perfection. These are not just phrases on a page; they reflect the way I believe horses should be approached and the standards I want Hawkez Haven to keep working towards.</p>
            <p>I do not pretend to have every answer. I believe in continuing to learn, adapting to each horse and being honest about what they need. The aim is not to save every horse quickly. It is to care for each horse properly and give them the best chance we can.</p>
          </div>
          <blockquote className="mt-12 border-l-2 border-[#b8922a] pl-6">
            <p className="font-serif italic text-2xl md:text-3xl leading-snug">“Sometimes a horse doesn't need someone to fix them. They just need someone willing to give them a second chance.”</p>
          </blockquote>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <h2 className="font-serif text-3xl md:text-4xl">The story continues in the paddock.</h2>
        <p className="mt-6 text-[#4a4a42] leading-relaxed text-lg">Hawkez Haven is based in Ashhurst, Manawatū, New Zealand. It is the ongoing work of rescue, rehabilitation, education and responsible rehoming — shaped by the horses who arrive, the lessons they bring and the people who help make their next chapter possible.</p>
        <p className="mt-5 text-[#4a4a42] leading-relaxed text-lg">To everyone who follows the horses, offers practical help, sponsors their care, volunteers or shares their stories: thank you. Every second chance is made up of many small acts of care.</p>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link to="/about" className="inline-flex items-center gap-2 rounded-full bg-[#b8922a] px-7 py-3 text-sm font-medium text-white hover:bg-[#8c6e1e] transition-colors">About Hawkez Haven <ArrowRight size={16} /></Link>
          <Link to="/horses" className="inline-flex items-center gap-2 rounded-full border border-[#1a1a18]/30 px-7 py-3 text-sm font-medium hover:bg-[#1a1a18] hover:text-[#f5f0e8] transition-colors">Meet the horses <MoveRight size={16} /></Link>
        </div>
      </section>
    </main>
  );
}
