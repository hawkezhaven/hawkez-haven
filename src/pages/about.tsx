import { Link } from "react-router-dom";
import { ArrowRight, Quote } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="bg-[#f5f0e8]">
      <section className="bg-[#1a1a18] text-[#f5f0e8] py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[#b8922a]">
            <span className="block h-px w-8 bg-[#b8922a]" />
            <span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">Our story</span>
          </div>
          <h1 className="mt-6 font-serif text-5xl md:text-6xl text-[#f5f0e8] leading-tight">More Than A Rescue.</h1>
          <p className="mt-6 text-lg text-[#f5f0e8]/70 leading-relaxed">Hawkez Haven was built on one simple belief: every horse deserves the opportunity to heal, to be understood and to find where they truly belong.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <div className="flex items-center gap-3 mb-4">
            <span className="block h-px w-8 bg-[#b8922a]" />
            <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">Why we are here</p>
          </div>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a18] leading-tight">Why Hawkez Haven Exists</h2>
          <p className="mt-6 text-[#4a4a42] leading-relaxed">Hawkez Haven was created to give horses the time, patience and understanding they deserve. Too often, horses are asked to be ready before they have had the chance to recover — physically, emotionally, or both. We believe a second chance should mean more than simply moving a horse somewhere else; it should mean giving them the opportunity to become settled, understood and genuinely prepared for what comes next.</p>
          <p className="mt-4 text-[#4a4a42] leading-relaxed">Our work centres on rescue, rehabilitation and responsible rehoming. Some horses arrive carrying the effects of neglect, injury, difficult experiences or simply a lifetime of being misunderstood. Others need time to rebuild confidence and learn that people can be safe. We meet each horse where they are and work forward from there.</p>
          <p className="mt-4 text-[#4a4a42] leading-relaxed">Rehabilitation is about more than physical recovery. It is about rebuilding confidence, trust and hope. It is about learning what each horse needs, addressing their health and wellbeing, and refusing to force them into a timeline that suits us.</p>
          <p className="mt-4 text-[#4a4a42] leading-relaxed">Every horse who arrives is given the space to become themselves again — at their own pace, in their own way, with people who choose to listen before they lead.</p>
        </div>
        <img src="/images/about-story.jpg" alt="A rescued horse being gently greeted at Hawkez Haven" loading="lazy" className="w-full rounded-3xl object-cover object-top aspect-[4/3] shadow-sm" />
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-24 md:pb-32">
        <div className="flex items-center gap-3 mb-4">
          <span className="block h-px w-8 bg-[#b8922a]" />
          <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">About Heather & Hawkez Haven</p>
        </div>
        <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a18] leading-tight">A life around horses led here.</h2>
        <p className="mt-6 text-[#4a4a42] leading-relaxed">Hawkez Haven – Second Chances was founded by Heather Hawker, also known as Heather Rankin and Hawkez. Her lifelong connection with horses and experience across riding, teaching, racetrack and stud work, and restarting horses helped shape the rescue’s welfare-first approach. Her journey with horses began when she was young. I taught myself to ride from around the age of 11, with help from my older sister, and horses became a constant part of my life.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">Over the years, that journey took me through many different sides of the horse world. I spent years riding and caring for horses, teaching riding lessons, working around the racetrack, working at a stud, and restarting local horses in the Wairarapa and bringing them back into work.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">I learnt a lot along the way — about riding, handling, training, horse care and the different personalities and quirks that make every horse an individual.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">But it wasn't until Rip came into my life that my understanding of horses really began to change.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">Rip wasn't simply another horse. He opened my eyes to a completely different way of looking at them. Through him, I began to understand that sometimes what a horse needs most isn't more pressure, more training or someone trying to make them fit into a mould.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">Sometimes they need someone to stop, listen and see the horse underneath everything that has happened to them.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">Rip showed me just how much patience, trust, time and understanding could change a horse. He challenged what I thought I knew and started me on a very different path — one where the horse's individual needs, experiences and wellbeing came first.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">That journey eventually became Hawkez Haven.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">Hawkez Haven grew from years spent around horses, but also from everything Rip taught me about seeing them differently. It is not about having all the answers. It is about being willing to listen, learn, adapt and give each horse the time they need.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">That is the heart of Hawkez Haven: <strong>rescue, rehabilitation, education and responsible rehoming</strong>, with the welfare of the horse at the centre of every decision.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">Because sometimes a horse doesn't need someone to fix them.</p>
        <p className="mt-4 text-[#4a4a42] leading-relaxed">They just need someone willing to give them a second chance.</p>
      </section>

      <section className="bg-[#ede5d4] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <div className="flex items-center justify-center gap-3 mb-4 text-[#b8922a]"><span className="block h-px w-8 bg-[#b8922a]" /><p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">How we work</p><span className="block h-px w-8 bg-[#b8922a]" /></div>
            <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a18] leading-tight">Our Philosophy</h2>
            <p className="mt-4 text-[#4a4a42]">These five principles guide every interaction, every decision and every quiet moment in the paddock.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[{title:"Connection Before Correction",desc:"We build trust first. A horse who feels safe will try far more willingly than one who is simply told what to do."},{title:"Patience Before Pressure",desc:"Progress cannot be rushed. We give horses the time they need to understand, adjust and choose to participate."},{title:"Understanding Before Judgement",desc:"Every behaviour tells a story. We look for the 'why' behind a reaction before deciding what comes next."},{title:"Progress Over Perfection",desc:"Small steps matter. A quieter eye, a softer step, a willingness to approach — these are the victories we celebrate."},{title:"Second Chances Always",desc:"No horse is beyond hope. With the right care, the right match and the right time, new beginnings are possible."}].map(({title,desc})=>(<div key={title} className="bg-white rounded-2xl p-8 border border-[#ddd4be]/50 shadow-sm"><div className="w-2 h-2 rounded-full bg-[#b8922a] mb-4" /><h3 className="font-serif text-xl text-[#1a1a18] mb-3">{title}</h3><p className="text-sm text-[#4a4a42] leading-relaxed">{desc}</p></div>))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4 text-[#b8922a]"><span className="block h-px w-8 bg-[#b8922a]" /><p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">The journey</p></div>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a18] leading-tight">What Rehabilitation Means Here</h2>
          <p className="mt-6 text-[#4a4a42] leading-relaxed">There is no single Hawkez Haven rehabilitation programme. Each horse starts from a different place, so their journey is shaped around their individual needs. That can include veterinary and farrier care, nutrition, groundwork, confidence building, learning to communicate, or simply having enough time and consistency to settle.</p>
          <p className="mt-4 text-[#4a4a42] leading-relaxed">We pay attention to the small things: how a horse responds to a person approaching, whether they can relax, how they cope with handling, what makes them worried and what helps them feel secure. Those observations matter because rehabilitation is not just about producing a rideable horse. It is about helping a horse become healthier, more confident and better understood.</p>
          <p className="mt-4 text-[#4a4a42] leading-relaxed">For horses who are ready for a new home, that understanding becomes part of the matching process. We want adopters to know the horse in front of them — their strengths, their needs, their quirks and the support they may require — so that a second chance can become a lasting one.</p>
        </div>
      </section>

      <section className="bg-[#ede5d4] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 mb-4 text-[#b8922a]"><span className="block h-px w-8 bg-[#b8922a]" /><p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">The difference</p></div>
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a18] mb-14">What Makes Hawkez Haven Different</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[{title:"Individual rehabilitation",desc:"No two horses recover in the same way. Each horse receives a tailored plan shaped by their history, health and temperament."},{title:"Honest horse matching",desc:"We match horses to people based on compatibility, experience and lifestyle — never convenience or pressure."},{title:"Education before expectation",desc:"We help adopters, volunteers and visitors understand horses before asking them to handle, ride or care for one."},{title:"Lifelong support",desc:"Our relationship does not end at adoption. We remain available for guidance, advice and support for every horse's lifetime."},{title:"Quality over quantity",desc:"We take in only what we can care for well. Every horse here receives attention, time and the resources they need."}].map(({title,desc})=>(<div key={title} className="bg-[#f5f0e8]/70 rounded-2xl p-7"><h3 className="font-serif text-xl text-[#1a1a18] mb-2">{title}</h3><p className="text-sm text-[#4a4a42] leading-relaxed">{desc}</p></div>))}
          </div>
          <blockquote className="mt-16 border-l-4 border-[#b8922a] pl-6 max-w-2xl"><p className="font-serif italic text-2xl text-[#1a1a18]">"We are not trying to save every horse quickly. We are trying to care for each horse properly."</p></blockquote>
        </div>
      </section>

      <section className="bg-[#1a1a18] text-[#f5f0e8] py-24 md:py-32">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Quote size={32} className="text-[#b8922a] mx-auto mb-6" />
          <h2 className="font-serif text-4xl md:text-5xl text-[#f5f0e8] leading-tight">Our Promise</h2>
          <p className="mt-6 text-[#f5f0e8]/70 leading-relaxed">To every horse who comes to Hawkez Haven, we promise that your welfare will always come first. Every decision — medical, emotional, rehoming or retirement — will be made with your best interest at heart.</p>
          <p className="mt-4 text-[#f5f0e8]/70 leading-relaxed">To every adopter, volunteer and supporter, we promise honesty, transparency and ongoing support. We will tell you the truth about a horse's needs, their progress and what they require to thrive.</p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
        <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a18] max-w-2xl mx-auto">Every Great Journey Begins With Compassion.</h2>
        <p className="mt-4 text-[#4a4a42]">Whether you are hoping to adopt, sponsor, volunteer or simply learn more, there is a place for you in this story.</p>
        <p className="mt-4 text-sm text-[#4a4a42] leading-relaxed max-w-2xl mx-auto">Hawkez Haven – Second Chances is independently operated and not yet a registered charitable organisation. Donations and sponsorship contributions directly support the care of our horses and are not currently tax-deductible.</p><div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link to="/horses" className="inline-flex items-center gap-2 px-7 py-3 bg-[#b8922a] text-white text-sm font-medium rounded-full hover:bg-[#8c6e1e] transition-colors cursor-pointer">Meet Our Horses <ArrowRight size={16} /></Link>
          <Link to="/adoption" className="inline-flex items-center gap-2 px-7 py-3 border border-[#1a1a18] text-[#1a1a18] text-sm font-medium rounded-full hover:bg-[#1a1a18] hover:text-[#f5f0e8] transition-colors cursor-pointer">Adoption</Link>
          <Link to="/support" className="inline-flex items-center gap-2 px-7 py-3 border border-[#1a1a18] text-[#1a1a18] font-medium rounded-full hover:bg-[#1a1a18] hover:text-[#f5f0e8] transition-colors cursor-pointer">Support A Second Chance</Link>
        </div>
      </section>
    </div>
  );
}
