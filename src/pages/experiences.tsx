import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import EnquiryForm from "./_components/EnquiryForm.tsx";

type Experience = {
  id: string;
  title: string;
  subtitle: string;
  duration: string;
  price: string;
  priceNote: string;
  priceLines?: string[];
  maxPeople: string;
  level: string;
  desc: string;
  learn: string[];
  image?: string;
  available?: boolean;
};

const EXPERIENCE_OPTIONS: string[] = [
  "Riding Lessons",
  "Jasper & Onyx — Little Minis",
  "Volunteer Application",
  "The Horse Pamper Session",
  "Ground Time — Simply Being with Horses",
  "Home Education — Learn, Explore & Unwind",
  "Behind the Rescue",
];

const EXPERIENCES: Experience[] = [
  {
    id: "riding-lessons",
    title: "Riding Lessons",
    subtitle: "Private lessons built around the rider and suitable horse",
    image: "/images/pedro-lesson.jpg",
    duration: "1 hour",
    price: "",
    priceNote: "",
    priceLines: ["All riders — $50 per 1-hour lesson", "Children aged 5–7 — optional donation; give what you can. Every contribution goes towards caring for horses in need."],
    maxPeople: "Private (1 rider per lesson)",
    level: "Beginners welcome (all ages)",
    available: true,
    desc: "Private, progressive horsemanship and riding lessons focused on building confident, capable horse people. Lessons are $50 for all riders, with children aged 5–7 welcome for an optional donation of whatever their family can give. Every contribution helps care for horses in need at Hawkez Haven. Lessons include safe handling, grooming, tacking up, groundwork, horse behaviour and ridden skills tailored to the rider's experience and the horse's needs. Horse allocation is based on the rider's experience and each horse's suitability at the time. No particular horse is guaranteed. All lessons are booked in advance.",
    learn: ["Safe handling, grooming and horse care", "Tacking up and preparation", "Groundwork and communication before riding", "Balance, position, feel and ridden skills", "Reading your horse and adapting to their responses"],
  },
  {
    id: "little-minis",
    title: "Jasper & Onyx — Little Minis",
    image: "/images/Jasper and Onyx-experience.png",
    subtitle: "A gentle mini-horse experience for little kids",
    duration: "30 minutes",
    price: "Optional donation at the gate",
    priceNote: "",
    maxPeople: "One family booking at a time",
    level: "Little kids — age suitability confirmed when you enquire",
    available: true,
    desc: "A gentle, welfare-led experience with Jasper and Onyx. Children can brush and pat the minis, have a photo with them, and take them for a short in-hand walk as part of their daily exercise. There is no riding — just grooming, learning, connection and little-mini-horse fun. Sessions are booked in advance and limited to one session per day, either morning or afternoon, so Jasper and Onyx have plenty of rest. Participation is always subject to their comfort and welfare on the day.",
    learn: ["Brushing and gentle grooming", "Safe, respectful interaction with miniature horses", "Reading simple horse body language", "A short supervised in-hand walk", "A photo memory with Jasper & Onyx"],
  },
  {
    id: "volunteer",
    title: "Volunteer at Hawkez Haven",
    subtitle: "Become part of the second-chances team",
    duration: "By arrangement",
    price: "No charge",
    priceNote: "",
    maxPeople: "Application and approval required",
    level: "Role suitability depends on age, experience and availability",
    available: true,
    desc: "Interested in helping horses who need a second chance? Start by completing our volunteer application. We review applications first and contact suitable applicants to arrange an induction and discuss appropriate tasks. Volunteer visits and shifts are scheduled in advance. Please do not arrive without an approved application and confirmed arrangement. Volunteering is not a casual drop-in activity, and places depend on the needs of the horses and the rescue.",
    learn: ["How the rescue operates day to day", "Safe, supervised horse-care tasks appropriate to your experience", "Respectful handling and horse welfare", "What commitment and reliability look like in a rescue setting"],
  },
  {
    id: "horse-pamper",
    title: "The Horse Pamper Session",
    subtitle: "Slow down, groom and get to know a horse",
    duration: "1 hour",
    price: "Optional donation",
    priceNote: "",
    maxPeople: "One family per booking",
    level: "Beginners welcome; children with an accompanying adult",
    available: true,
    desc: "Enjoy an unhurried, guided grooming session with a suitable horse chosen by the Hawkez Haven team. Learn how to use grooming tools, care for a horse's coat and mane, notice signs of comfort or uncertainty, and make the experience positive for the horse. This is a hands-on care session, not a riding session. Every visit is booked and confirmed in advance, and the horse is selected according to welfare and suitability on the day.",
    learn: ["Choosing and using grooming tools", "Coat, mane and tail care", "Recognising signs of relaxation and discomfort", "Safe positioning and respectful interaction", "Making grooming a positive experience for the horse"],
  },
  {
    id: "ground-time",
    title: "Ground Time — Simply Being with Horses",
    subtitle: "Quiet connection, groundwork and time together",
    duration: "1 hour",
    price: "Optional donation",
    priceNote: "",
    maxPeople: "Up to 2 participants",
    level: "Beginners welcome — no riding or previous experience needed",
    available: true,
    desc: "Not everyone wants to ride — sometimes people simply want to spend time with horses. This relaxed, guided experience is about being around a suitable horse, getting to know their personality, brushing and grooming, walking alongside them where appropriate, and learning to understand their body language. There is no riding, no performance and no pressure to achieve anything. You can take your time, ask questions, enjoy their company and learn simple, respectful groundwork at a pace that suits both you and the horse. Every session is booked and confirmed in advance, and the horse is chosen according to suitability and welfare on the day.",
    learn: ["Spending quiet, unrushed time with a horse", "Brushing and gentle grooming", "Understanding horse body language and personal space", "Walking alongside a horse where suitable", "Simple, calm groundwork and connection"],
  },
  {
    id: "home-education",
    title: "Home Education — Learn, Explore & Unwind",
    subtitle: "A hands-on learning experience for one family at a time",
    image: "/images/home-education-experience.jpg",
    duration: "2 hours, with an optional extra hour",
    price: "Optional donation at the gate",
    priceNote: "",
    maxPeople: "One family per booking — siblings welcome",
    level: "Available during school terms and school holidays; activities follow horse welfare and the rescue’s needs on the day",
    available: true,
    desc: "Available during school terms and school holidays, this is a practical, welcoming learning visit where children discover more about horses and the responsibilities involved in caring for them. The two-hour session may include horse behaviour and body language, safe handling, grooming, nutrition, daily care, welfare and the work involved in rescue and rehabilitation. Each booking is for one family only, whether one child or several siblings, so the session can be shaped around their ages, interests and learning goals. Families can choose to add an extra hour at the end for a relaxed, supervised wind-down, with time to potter around and enjoy seeing other animals on the property, such as rabbits, guinea pigs and birds, and lambs if we have them here at the time. Every visit is different, because the horses always come first. What the children get to do on the day will depend on how the horses are feeling and what is happening at the rescue — there may be rehabilitation work, injuries needing attention, horses requiring quiet time, or simply a calm day where things run smoothly. We will shape the activities around the horses’ needs, welfare and comfort on the day, so the planned experience may change. Other animals and access to them are also subject to their wellbeing, routines and safety. All visits are booked and confirmed in advance.",
    learn: ["Horse behaviour, body language and safe interaction", "Grooming, nutrition and everyday horse care", "Understanding welfare and the needs of rescue horses", "How rehabilitation and responsible rehoming work", "Optional relaxed time to see other animals and wind down"],
  },
  {
    id: "behind-the-rescue",
    title: "Behind the Rescue",
    subtitle: "A small-group look at rescue, rehabilitation and welfare",
    duration: "1.5 hours",
    price: "Optional donation",
    priceNote: "",
    maxPeople: "Up to 4 people",
    level: "All levels — no riding required",
    available: true,
    desc: "Discover what goes into giving a horse a second chance. This guided visit introduces the realities of rescue, rehabilitation, daily care and responsible rehoming. Hear how we assess each horse as an individual, why progress cannot be rushed, and what welfare-first care looks like in practice. This is an educational visit rather than an opportunity to handle every horse. All visits are pre-booked, and the horses available to meet will depend on their wellbeing and routine.",
    learn: ["The first steps when a horse enters rescue", "Rehabilitation, patience and individual care plans", "Daily feed, farrier and veterinary responsibilities", "Responsible rehoming and lifelong safety nets", "How the public can support better horse welfare"],
  },
];

const FAQS = [
  ["Do I need horse experience?", "No experience is needed for Ground Time, the pamper session or some other activities. Each listing explains the level expected, and we will confirm suitability before accepting a booking."],
  ["Do I need to book?", "Yes. Every lesson, activity, visit and volunteer induction must be arranged and confirmed in advance. We do not accept drop-ins or unannounced visitors."],
  ["Can I ride during an experience?", "Riding is only included in a booked riding lesson. Other activities are non-ridden unless we specifically agree otherwise in advance."],
  ["Are the activities suitable for children?", "Some activities are suitable for children. Please include each participant's age in your enquiry so we can confirm what is appropriate. Children must have an accompanying responsible adult where required."],
  ["Will I meet a particular horse?", "No particular horse is guaranteed for general activities. The horse is selected by Hawkez Haven according to suitability, behaviour, confidence and welfare on the day. Jasper and Onyx are the named minis for their dedicated experience."],
  ["How does volunteering work?", "Volunteering starts with an application. Suitable applicants are contacted to arrange an induction. All volunteer attendance and shifts are scheduled and confirmed in advance; please do not arrive without approval."],
  ["How do donations work?", "Non-lesson experiences are offered by optional donation at the gate on arrival. There is no set fee and no obligation to donate. Riding lessons have the prices shown on this page. Volunteering is free."],
  ["Where are sessions held?", <>All sessions take place at Hawkez Haven in Ashhurst, <strong>North Island</strong>, Manawatū, New Zealand. The exact arrangements are confirmed when your booking is accepted.</>],
  ["What should I wear?", "Closed-toe shoes are required and long trousers are recommended. We will advise you of any additional safety equipment needed for your booked activity."],
] as const;

export default function ExperiencesPage() {
  return (
    <div className="bg-[#f5f0e8]">
      <section className="bg-[#1a1a18] text-[#f5f0e8] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[#b8922a]"><span className="block h-px w-8 bg-[#b8922a]" /><span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">Education & Horsemanship • Ashhurst, <strong>North Island</strong>, Manawatū</span></div>
          <h1 className="mt-6 font-serif text-5xl md:text-6xl text-[#f5f0e8] leading-tight max-w-4xl">Education & Horsemanship</h1>
          <p className="mt-6 text-lg text-[#f5f0e8]/70 max-w-3xl leading-relaxed">Discover a small range of bookable experiences at Hawkez Haven in Ashhurst, <strong>North Island</strong>, Manawatū. From private riding lessons and time with Jasper and Onyx to volunteer opportunities and hands-on horse education, every visit is arranged in advance and shaped around the horses’ welfare.</p>
          <div className="mt-8 inline-flex items-center rounded-full border border-[#b8922a]/40 bg-[#b8922a]/10 px-5 py-3 text-sm text-[#f5f0e8]/80"><span className="text-[#b8922a] font-medium mr-2">Bookings only</span> Every visit, activity, lesson and volunteer induction must be booked and confirmed in advance. No drop-ins.</div>
          <p className="mt-4 text-[#f5f0e8]/50 text-sm">Advance bookings only • Small groups • Horse welfare comes first. Please wait for confirmation before visiting.</p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20"><div className="rounded-3xl bg-white border border-[#ddd4be]/60 shadow-sm p-8 md:p-12"><div className="flex items-center gap-3 text-[#b8922a] mb-5"><span className="block h-px w-8 bg-[#b8922a]" /><span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">Education before expectation</span></div><h2 className="font-serif text-3xl md:text-4xl text-[#1a1a18] leading-tight mb-5">Knowledge, feel and connection — with the horse at the centre.</h2><div className="space-y-4 text-[#4a4a42] leading-relaxed"><p>Good horsemanship is more than getting a horse to do what we ask. It is learning to notice what the horse is saying, understanding why they respond the way they do, and knowing when to slow down, change the question or simply listen.</p><p>At Hawkez Haven, education is welfare-first and practical. We teach horse care, safe handling, groundwork, communication, ridden skills and the thinking behind them. You will learn to read body language, recognise tension and uncertainty, develop timing and feel, and build trust without rushing the horse.</p><p>Whether you are a complete beginner, a returning rider, a parent wanting your child to learn safely, or an experienced horse person wanting to deepen your understanding, the goal is the same: <strong className="text-[#1a1a18]">become the kind of horse person your horse can trust.</strong></p></div><figure className="mt-8 overflow-hidden rounded-2xl border border-[#ddd4be]/60 shadow-sm"><img src="/images/education-horsemanship.jpg" alt="A hands-on learning moment at Hawkez Haven, with participants taking time to learn together." loading="lazy" className="w-full max-h-[560px] object-cover object-center" /><figcaption className="px-5 py-3 text-sm text-[#6b6254] italic">Learning together, one moment at a time at Hawkez Haven.</figcaption></figure></div></section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-12"><div className="rounded-3xl bg-white border border-[#ddd4be]/50 shadow-sm p-8 md:p-10"><div className="flex items-center gap-3 mb-4"><span className="block h-px w-8 bg-[#b8922a]" /><p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">Build your pathway</p></div><h2 className="font-serif text-3xl md:text-4xl text-[#1a1a18] mb-4">Build Your Hawkez Haven Experience</h2><p className="text-[#4a4a42] leading-relaxed mb-6">Want to keep learning? Choose the experience that best suits your goals and current confidence. Home-education visits are private to one family, with a two-hour learning session and an optional extra hour to unwind and explore the other animals. If you'd like a more tailored visit, mention what you'd like to learn when you enquire and we'll talk through the options currently available.</p><div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm"><div className="bg-[#f5f0e8] rounded-2xl p-5"><strong className="text-[#1a1a18]">Discover</strong><p className="mt-2 text-[#4a4a42]">Horse Care & Discovery or Inside the Herd</p></div><div className="bg-[#f5f0e8] rounded-2xl p-5"><strong className="text-[#1a1a18]">Connect</strong><p className="mt-2 text-[#4a4a42]">Rescue & Rehabilitation</p></div><div className="bg-[#f5f0e8] rounded-2xl p-5"><strong className="text-[#1a1a18]">Understand</strong><p className="mt-2 text-[#4a4a42]">Practical rescue and welfare learning</p></div><div className="bg-[#f5f0e8] rounded-2xl p-5"><strong className="text-[#1a1a18]">Ride</strong><p className="mt-2 text-[#4a4a42]">Riding Lessons</p></div></div></div></section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20 space-y-8">
        {EXPERIENCES.map((exp, i) => (
          <div key={exp.id} id={exp.id} className={`rounded-3xl overflow-hidden grid lg:grid-cols-[1fr_1.6fr] border border-[#ddd4be]/50 shadow-sm ${i % 2 === 1 ? "bg-[#ede5d4]" : "bg-white"} ${exp.available === false ? "opacity-75" : ""}`}>
            <div className="p-8 md:p-10 border-b lg:border-b-0 lg:border-r border-[#ddd4be]/50"><p className="text-xs italic text-[#b8922a] mb-2">{exp.subtitle}</p><h2 className="font-serif text-3xl text-[#1a1a18] leading-tight">{exp.title}</h2><div className="mt-6 space-y-3 text-sm text-[#4a4a42]"><div className="flex items-center gap-3"><span className="text-[#b8922a] font-medium w-20 shrink-0">Duration</span><span>{exp.duration}</span></div><div className="flex items-start gap-3"><span className="text-[#b8922a] font-medium w-20 shrink-0">Cost</span>{exp.priceLines ? <div className="space-y-0.5">{exp.priceLines.map(line => <p key={line} className="text-sm text-[#1a1a18]">{line}</p>)}</div> : <span className="font-serif text-xl text-[#1a1a18]">{exp.price} <span className="text-sm font-sans text-[#4a4a42]">{exp.priceNote}</span></span>}</div><div className="flex items-center gap-3"><span className="text-[#b8922a] font-medium w-20 shrink-0">Group</span><span>{exp.maxPeople}</span></div><div className="flex items-start gap-3"><span className="text-[#b8922a] font-medium w-20 shrink-0">Level</span><span>{exp.level}</span></div></div><Link to={exp.id === "volunteer" ? "/volunteer" : "/enquire/experiences"} className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-[#b8922a] text-white text-sm font-medium rounded-full hover:bg-[#8c6e1e] transition-colors cursor-pointer">{exp.id === "volunteer" ? "Apply to volunteer" : "Request a booking"} <ArrowRight size={16} /></Link></div>
            <div className="p-8 md:p-10 flex flex-col justify-between"><div>{exp.image && <div className="mb-6 overflow-hidden rounded-2xl bg-[#ede5d4]/60 border border-[#ddd4be]/50 shadow-sm flex items-center justify-center p-2"><img src={exp.image} alt={exp.title} loading="lazy" className="w-full max-h-80 sm:max-h-96 object-contain rounded-xl" /></div>}<p className="text-[#4a4a42] leading-relaxed mb-6 whitespace-pre-line">{exp.desc}</p><h4 className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a] mb-4">What you'll learn</h4><ul className="space-y-2">{exp.learn.map(item => <li key={item} className="flex items-start gap-2 text-sm text-[#4a4a42]"><span className="mt-2 block w-1.5 h-1.5 rounded-full bg-[#b8922a] shrink-0" />{item}</li>)}</ul></div></div>
          </div>
        ))}
      </section>

      <section className="bg-[#ede5d4] py-20"><div className="max-w-3xl mx-auto px-4 sm:px-6"><div className="flex items-center gap-3 mb-4"><span className="block h-px w-8 bg-[#b8922a]" /><p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">Good to know</p></div><h2 className="font-serif text-3xl text-[#1a1a18] mb-8">Before you book</h2><div className="grid md:grid-cols-2 gap-6">{[{title:"Location",desc:"All experiences take place at Hawkez Haven, Ashhurst, North Island, New Zealand. We are a working property — please do not drop in unannounced."},{title:"What to wear",desc:"Closed-toe shoes are required. Long trousers are recommended. We'll provide any additional safety equipment needed."},{title:"Booking",desc:"All activities, lessons and visits must be booked and confirmed in advance. We do not accept drop-ins. Horse allocation depends on each horse’s suitability and welfare at the time."},{title:"Cancellations",desc:"We understand things come up. Please give us as much notice as possible if you need to reschedule. We'll do our best to find a suitable alternative."},{title:"Children",desc:"Children are welcome in most sessions. Please mention their ages when booking so we can match them with the right horse and experience."},{title:"Donations & lessons",desc:"Non-lesson experiences are by optional donation at the gate on arrival. Riding lessons are charged at the prices shown. Volunteering is free."}].map(({title,desc})=><div key={title} className="bg-white rounded-xl p-5 border border-[#ddd4be]/50"><h3 className="font-medium text-[#1a1a18] text-sm mb-1">{title}</h3><p className="text-sm text-[#4a4a42] leading-relaxed">{title === "Location" ? <>All experiences take place at Hawkez Haven, Ashhurst, <strong>North Island</strong>, New Zealand. We are a working property — please do not drop in unannounced.</> : desc}</p></div>)}</div></div></section>

      <section className="bg-[#1a1a18] text-[#f5f0e8] py-16 md:py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[#b8922a]/30 bg-[#f5f0e8]/5 p-8 md:p-12 text-center">
            <div className="flex items-center justify-center gap-3 mb-4"><span className="block h-px w-8 bg-[#b8922a]" /><p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">Optional support</p><span className="block h-px w-8 bg-[#b8922a]" /></div>
            <h2 className="font-serif text-3xl md:text-4xl text-[#f5f0e8]">A little help goes a long way.</h2>
            <p className="mt-4 max-w-2xl mx-auto text-sm md:text-base leading-relaxed text-[#f5f0e8]/75">Optional donations can be made at the gate when you arrive for a non-lesson activity. There is no set fee and no obligation to donate. Riding lessons are separately priced, and volunteering is free after application and approval.</p>
            <p className="mt-3 max-w-2xl mx-auto text-sm leading-relaxed text-[#f5f0e8]/65">If you would like to contribute, choose any amount that feels comfortable on our Support page. Donations help with the horses’ everyday needs, including feed, farrier care, veterinary treatment and rehabilitation.</p>
            <Link to="/support" className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-[#b8922a] px-7 py-3 text-sm font-medium text-white transition-colors hover:bg-[#8c6e1e]">Give what feels right <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20"><div className="flex items-center gap-3 mb-4"><span className="block h-px w-8 bg-[#b8922a]" /><p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">Frequently asked questions</p></div><h2 className="font-serif text-3xl md:text-4xl text-[#1a1a18] mb-8">Questions before you visit?</h2><div className="space-y-4">{FAQS.map(([question, answer]) => <details key={question} className="bg-white rounded-2xl border border-[#ddd4be]/50 p-5"><summary className="cursor-pointer font-medium text-[#1a1a18]">{question}</summary><p className="mt-3 text-sm text-[#4a4a42] leading-relaxed">{answer}</p></details>)}</div></section>

      <section className="max-w-2xl mx-auto px-4 sm:px-6 py-20"><div className="flex items-center gap-3 mb-4"><span className="block h-px w-8 bg-[#b8922a]" /><p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">Book an experience</p></div><h2 className="font-serif text-4xl text-[#1a1a18] mb-3">Request a booking</h2><p className="text-[#4a4a42] mb-8 text-sm">Choose the activity, tell us who is attending and suggest your preferred dates. Your request is not a confirmed booking until Hawkez Haven has replied and agreed the arrangements. Please do not arrive without confirmation. Volunteer applications are submitted separately through the volunteer page.</p><EnquiryForm subject="Summer Experience & Horsemanship Enquiry" serverSend fields={[{id:"experience",label:"What would you like to explore?",type:"select",options:EXPERIENCE_OPTIONS},{id:"people",label:"Number of participants"},{id:"ages",label:"Ages of everyone attending"},{id:"dates",label:"Preferred dates or general availability"},{id:"level",label:"Your horse experience (if any)"},{id:"learning_goals",label:"What would you most like to learn or experience?"}]} /></section>
    </div>
  );
}
