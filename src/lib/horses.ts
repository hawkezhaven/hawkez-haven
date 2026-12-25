import { ritzPhoto } from "./ritz-photo";

export type HorseStatus = "Permanent Resident" | "Long-term Lease" | "Future Rehoming Candidate" | "Available for Adoption" | "Available for Foster or Lease" | "Available for Lease" | "Under Assessment" | "Placement Confirmed";

export type Horse = {
  id: string;
  name: string;
  status: HorseStatus;
  availability?: string;
  ownershipTags?: string[];
  horseCount?: number;
  sex: string;
  breed: string;
  journeyBegan: string;
  tagline: string;
  description: string;
  storyTitle: string;
  fullStory: string;
  lookingForward: string;
  riderLevel: string;
  height: string;
  age: string;
  colour: string;
  microchip?: string;
  disciplines?: string[];
  image: string;
};

export const HORSES: Horse[] = [
  {
    id: "rip",
    name: "Rip",
    status: "Permanent Resident",
    sex: "Gelding",
    breed: "Thoroughbred",
    journeyBegan: "2021",
    tagline: "The horse who inspired it all.",
    description: "The foundation horse of Hawkez Haven who inspired our mission and remains the heart of our rescue.",
    storyTitle: "Rip - The Horse That Started It All",
    disciplines: [
      "Hawkez Haven Resident",
      "Groundwork",
      "Foundation Teacher",
      "Supervised Riding"
    ],
    riderLevel: "Intermediate+ (Ridden strictly within Hawkez Haven under supervision; not a public lesson horse).",
    height: "16.2hh",
    age: "10 years",
    colour: "Bay",
    image: "/images/rip.jpg",
    lookingForward: "Rip will always call Hawkez Haven home. As our foundation resident, he continues to shape how we understand, care for, and listen to every horse who arrives after him.",
    fullStory: `Rip arrived in August 2021, advertised as a “project horse”. He was underweight and in poor condition, with rain rot, neglected feet, dental needs, worms and a painful tailbone infection. He was also unsure of people and had little reason to trust them.

We gave him time, care and a safe place to settle, without asking anything of him. Slowly, Rip began to relax and show us the horse underneath. He became a much-loved companion to Turbo, and after we lost Turbo, Rip and I found comfort in one another.

Rip taught us the value of patience, trust and looking beyond what is immediately visible. He is the foundation horse of Hawkez Haven and the reason our rescue began. Every horse who comes through our gates benefits from the lessons he has taught us. He will always call Hawkez Haven home.

Care, Health & Well-being:

• Hoof & Joint Care: Regular balanced farrier care and senior mineral supplementation to support strong, healthy hooves.

• Skin Management: Requires breathable, clean rugging in wet winter months to safeguard against recurring skin sensitivities.

• Routine & Environment: Thrives with a predictable herd routine, calm handling, and strong trust-based leadership.`
  },
  {
    id: "haven",
    name: "Haven",
    status: "Available for Lease",
    availability: "6–12 month lease • Extension may be considered by agreement",
    sex: "Mare",
    breed: "Thoroughbred",
    journeyBegan: "2026",
    tagline: "Sweet, trustworthy, and endlessly kind.",
    description: "A gentle, trustworthy Thoroughbred mare available for a suitable 6–12 month lease, with the possibility of an extension by mutual agreement. She remains a Hawkez Haven horse.",
    storyTitle: "Haven - The Horse Who Found Her Place",
    disciplines: [
      "Confidence Building",
      "Road & Trail Riding",
      "Groundwork",
      "Teaching Team"
    ],
    riderLevel: "Beginner (Calm and steady in new trail environments; sweet and patient at home).",
    height: "16.0hh",
    age: "13 years",
    colour: "Dark Bay",
    image: "/images/haven.jpg",
    lookingForward: "Haven is available for a suitable lease of 6–12 months. An extension may be considered at the end of the agreed term, depending on the leasee’s circumstances and suitability, Haven’s wellbeing, and mutual agreement. She remains owned by Hawkez Haven throughout the lease, with the security of returning to us when the lease ends or if circumstances change.",
    fullStory: `Haven came to Hawkez Haven with a racing background and a history of uncertainty in her relationships with people. When she arrived, she could be pushy, charge at handlers and challenge personal space. Beneath that bold behaviour, we saw a mare who needed calm, consistent leadership.

We chose patience and clear boundaries rather than force. It took time, but Haven gradually began to trust us. The mare who once kept her distance became affectionate and willing to look to her people for guidance.

Today, Haven enjoys road rides, trails and groundwork. She is a sweet, trustworthy mare who has also helped with riding lessons. Haven is available for a suitable 6–12 month lease, with an extension considered by mutual agreement. She remains owned by Hawkez Haven, with us as her home base.

Care, Health & Well-being:

• Routine & Handling: Responds best to clear, gentle boundaries and consistent, patient handlers.

• Workload: Enjoys road hacking, trail adventures, and structured horsemanship lessons.

• Management: Standard balanced nutrition, regular farrier care, and quality herd paddock turnout.`
  },
  {
    id: "pedro",
    name: "Pedro",
    status: "Placement Confirmed",
    ownershipTags: ["Long-term Lease", "Hawkez Haven's Team"],
        sex: "Gelding",
    breed: "Thoroughbred",
    journeyBegan: "2025",
    tagline: "Our gentle teacher.",
    description: "Affectionately known as 'Big Red,' a placid, kind chestnut gelding who remains a permanent Hawkez Haven horse while enjoying a one-year lease home.",
    storyTitle: "Pedro - The Horse Who Chose Partnership",
    disciplines: [
      "Pleasure Riding",
      "Groundwork & Liberty",
      "Teaching Team",
      "Farm & Trail Hacking"
    ],
    riderLevel: "Beginner to Experienced (Best suited to a knowledgeable home with consistent routine).",
    height: "16.1hh",
    age: "10 years",
    colour: "Chestnut",
    image: "/images/pedro new year home.jpg",
    lookingForward: "Pedro has moved to his new lease home for one year. He remains a Hawkez Haven horse, with the lifelong security of being able to return to us if his circumstances ever change.",
    fullStory: `Affectionately known as Big Red, Pedro arrived with strong opinions and a habit of doing things his own way. He was not immediately comfortable taking direction from everyone and could use his size to push through situations.

Pedro didn't need force; he needed consistency, understanding and a reason to work with his handler. With time, the arguments became cooperation and his softer nature came through.

Today, Pedro is a kind, placid chestnut Thoroughbred who has helped people build confidence and enjoy time with horses. He is a valued member of the Hawkez Haven teaching team. Pedro has now moved into a one-year lease home, but he has not been sold. He remains a Hawkez Haven horse, and he will always have a place to return if his circumstances change.

Care, Health & Well-being:

• Routine & Paddock Life: Thrives in a predictable daily routine with consistent herd turnout and one-on-one handling.

• Workload: Active pleasure horse who enjoys pleasure riding, trail rides, and horsemanship groundwork.

• Hoof & Nutrition: Regular farrier care and balanced equine nutrition supporting his active lifestyle.`
  },
  {
    id: "diablo",
    name: "Diablo",
    status: "Permanent Resident",
    sex: "Stallion",
    breed: "Thoroughbred",
    journeyBegan: "2025",
    tagline: "Our tiny little rebel.",
    description: "Our cheeky young horse in education, learning trust, groundwork, and life skills at his own pace.",
    storyTitle: "Diablo - The Little Rebel",
    disciplines: [
      "Young Horse Education",
      "Groundwork & In-Hand",
      "Groundwork & Desensitization",
      "Herd Member"
    ],
    riderLevel: "In Education (Not currently available for public riding; backed with his primary handler).",
    height: "14.1hh",
    age: "3 years",
    colour: "Redwood Bay",
    image: "/images/diablo road ride03.jpg",
    lookingForward: "Diablo will remain a permanent member of Hawkez Haven, growing up alongside our herd and completing his education at his own pace.",
    fullStory: `Diablo arrived as a small, two-year-old colt who had been unwanted because he wasn't expected to grow into the big Thoroughbred some people wanted. Hawkez Haven has never believed a horse's worth is measured in height, and our cheeky little rebel quickly made himself at home.

Now a young stallion, Diablo is playful, full of character and still growing into himself. He windsucks and needs ongoing management, but that has never changed his place in our family.

In January 2026, Diablo suffered a severe bout of colic. It was a frightening time, but he pulled through and continued his recovery. He has since been backed with his trusted handler and is progressing at his own pace. Diablo is a permanent Hawkez Haven resident, where he can keep learning and simply enjoy being a young horse.

Care, Health & Well-being:

• Digestive Health: Carefully managed diet and grazing protocol following his recovery from colic.

• Vice Management: Monitored for windsucking with environmental enrichment, paddock turnout, and supportive digestion management.

• Education: Consistent groundwork, in-hand agility, and desensitization respecting his youthful physical growth.`
  },
  {
    id: "khan",
    name: "Khan",
    status: "Permanent Resident",
    sex: "Gelding",
    breed: "Thoroughbred",
    journeyBegan: "2025",
    tagline: "The horse who taught us scars tell a story of survival.",
    description: "The 'paddock Labrador' of Hawkez Haven—loyal, deeply intuitive, and a much-loved teaching and companion gelding.",
    storyTitle: "Khan - The Bling Buster",
    disciplines: [
      "Farm & Trail Hacking",
      "Groundwork & Horsemanship",
      "Teaching Team",
      "Equine Companionship"
    ],
    riderLevel: "Confident Rider (Honest, thoughtful nature; appreciates a steady, confident partner).",
    height: "16.2hh",
    age: "10 years",
    colour: "Bay",
    image: "/images/khan.jpg",
    lookingForward: "Khan remains a forever resident and core member of our Teaching Team, sharing his honest nature with riders who appreciate the horse beneath the scars.",
    fullStory: `Khan arrived carrying a serious wound to the bulb of his front hoof, significant scarring, rain rot and very little condition. We later learned the hoof wound was likely much older than first reported. With ongoing care, his wounds healed and his condition improved.

His scars are part of his history, not a measure of his worth. Khan is a gentle, affectionate horse who loves following his people and being part of whatever is happening. He is happiest enjoying quiet farm hacks and companionship rather than demanding work.

Khan has found his person at Hawkez Haven and is a permanent resident. He is not looking for another home. His past experiences mean he has preferences around rugging, and he does best with thoughtful, comfortable management and the people he trusts.

Care, Health & Well-being:

• Hoof & Scar Care: Front bulb and leg scars are fully healed and sound; monitored during routine grooming and farrier visits.

• Rugging Preference: Highly sensitive to heavy or non-breathable rugs due to past rain rot trauma; prefers lightweight, breathable protection.

• Handling: Incredibly affectionate, loyal, and gentle; loves following his handlers and receiving one-on-one attention.`
  },
  {
    id: "kahu",
    name: "Kahu",
    status: "Future Rehoming Candidate",
    sex: "Gelding",
    breed: "Thoroughbred",
    journeyBegan: "2025",
    tagline: "The horse who chose to live again.",
    description: "A former eventing prospect who overcame severe shutdown and malnutrition to rediscover his joy and sparkle.",
    storyTitle: "Kahu - The Horse Who Chose to Live Again",
    disciplines: [
      "Jumping & Eventing Prospect",
      "Jumping & Flatwork",
      "Cross Country",
      "Pleasure & Trail Riding"
    ],
    riderLevel: "Intermediate (Kind, dependable nature with athletic potential for an all-round equestrian home).",
    height: "16.1hh",
    age: "10 years",
    colour: "Plain Bay",
    image: "/images/kahu-tacked.jpg",
    lookingForward: "Kahu is a future rehoming candidate. When ready, we will look for an intermediate home that appreciates his dependable heart and athletic capability.",
    fullStory: `Kahu arrived alongside Khan in poor condition, underweight and lacking interest in food, people or the world around him. He often stood alone and seemed to have lost his spark.

Recovery took time. We offered small, frequent feeds and gentle daily care, including patient grooming from one of our youngest team members. There was no quick fix; just showing up for him, day after day.

Then one day, after the others returned from a ride, Kahu whinnied and came cantering across the paddock to greet us. His spark had returned. It was a moment that showed just how far he had come.

Kahu is now a much brighter, more engaged horse and is looking for a suitable forever home. He needs people who understand that his progress came through patience and consistency, and who will continue giving him the security he deserves.

Care, Health & Well-being:

• Nutrition: Thriving on a balanced, high-forage diet following complete recovery of body condition and digestive strength.

• Athletic Conditioning: Responding well to progressive training, flatwork, and jumping exercises.

• Temperament: Honest, gentle, and deeply appreciative of a calm, loving bond with his handler.`
  },
  {
    id: "ritz",
    name: "Ritz",
    status: "Future Rehoming Candidate",
    sex: "Gelding",
    breed: "Thoroughbred",
    journeyBegan: "2026",
    tagline: "Not bossy. Just misunderstood.",
    description: "A striking 17hh gentle giant who loves quiet road rides, partnership, and clear, compassionate boundaries.",
    storyTitle: "Ritz - The Gentle Giant",
    disciplines: [
      "Road & Trail Riding",
      "Pleasure Hacking",
      "Groundwork & Partnership",
      "Groundwork Education"
    ],
    riderLevel: "Intermediate (Requires a calm, confident handler who prioritizes connection before correction).",
    height: "17.0hh",
    age: "9 years",
    colour: "Plain Bay",
    image: ritzPhoto,
    lookingForward: "Ritz is continuing his rehabilitation and education. His future placement will be matched to an intermediate handler who understands sensitive Thoroughbreds.",
    fullStory: `Ritz is a striking 17hh Thoroughbred with plenty of presence, schooling and experience. Like every horse, he has his own needs and is best matched with people who understand his size, history and temperament.

He has spent time turned out and is returning to ridden work at a sensible pace. He is traffic safe and enjoys having a job, but a good match matters more than rushing into the next chapter.

Ritz is being considered for rehoming through Hawkez Haven. We want to find him a capable, suitable home that can offer consistent handling, appropriate work and good day-to-day care. His future placement will be based on the right partnership, not simply finding the first available home.

Care, Health & Well-being:

• Handling & Riding: Flourishes with one-on-one hacking and scenic trail rides; prefers varied routines over repetitive arena schooling.

• Boundaries: Requires clear, gentle, and firm leadership to maintain confidence and trust.

• Management: Regular farrier care, routine dental maintenance, and spacious paddock grazing.`
  },
  {
    id: "joey",
    name: "Joey",
    status: "Available for Foster or Lease",
    availability: "Foster or long-term lease enquiries welcome",
    ownershipTags: ["Hawkez Haven's Team"],
        sex: "Gelding",
    breed: "Thoroughbred",
    journeyBegan: "2026",
    tagline: "Legends don't retire quietly.",
    description: "Our 20-year-old veteran Thoroughbred gelding and former Horse of the Year showjumper (formerly Rampant), enjoying his next chapter and available for the right foster or long-term lease home.",
    storyTitle: "Joey - The Horse Who Refused to Retire",
    disciplines: [
      "Pleasure Riding",
      "Companionship",
      "Light Hacking"
    ],
    riderLevel: "Confident Beginner to Experienced Home (Companionship & Light Duties)",
    height: "16.1hh - 16.2hh",
    age: "20 years",
    colour: "Dapple Liver Bay",
    image: "/images/joey-story.jpg",
    lookingForward: "Joey is available for the right foster or long-term lease arrangement. He will remain a Hawkez Haven horse, with the rescue retaining his ownership and providing a safety net if his circumstances ever change. We are looking for a kind, knowledgeable home that will value his comfort, experience, and gentle nature.",
    fullStory: `Joey, previously known as Rampant, came to Hawkez Haven with a well-known racing past and a new chapter ahead of him. These days, this older Thoroughbred needs a quieter approach and thoughtful management rather than a demanding workload.

Joey can be sensitive on hard or stony ground and may need hoof protection for comfort. He also needs careful pasture management and a steady routine. He must not have any groundwork done. He is only to go for an outing hack — light pleasure adventure with someone who wants or needs a more woah, steady riding partner. Not jumping, competition or intense schooling.

Joey is a gentle horse who responds to calm, patient handling. He is available for a suitable foster or long-term lease arrangement, but remains a Hawkez Haven horse. This is not an outright sale or permanent transfer; if his circumstances change, he will always have a safe place with us.

His Next Chapter:

• Foster or Lease: Joey is available for a suitable foster or long-term lease arrangement.

• Hawkez Haven Ownership: Joey remains a Hawkez Haven horse; this is not an outright sale or permanent transfer.

• Lifelong Safety Net: If his circumstances change, Hawkez Haven will remain his safety net.`
  },
  {
    id: "poppy",
    name: "Poppy",
    status: "Future Rehoming Candidate",
    sex: "Mare",
    breed: "Thoroughbred",
    journeyBegan: "2026",
    tagline: "The little firecracker with a very soft eye.",
    description: "A 9-year-old Thoroughbred mare with plenty of personality, a strong opinion about life, and a surprisingly soft side waiting for the right person to earn her trust.",
    storyTitle: "Poppy - The Firecracker Who Is Learning to Let Her Walls Down",
    disciplines: [
      "Groundwork",
      "Confidence Building",
      "Partnership Development",
      "Future Riding & Horsemanship"
    ],
    riderLevel: "To be assessed as her rehabilitation develops; potentially suited to a confident, gutsy young rider with knowledgeable adult support.",
    height: "15.1hh",
    age: "9 years",
    colour: "Bay",
    microchip: "985125000100349",
    image: "/images/poppys first day.jpg",
    lookingForward: "Poppy has no deadline and no timetable. For now, she is settling into Hawkez Haven, learning that she is safe, and allowing us to discover who she really is. Her eventual goal is to find the right rider and handler with whom she can genuinely thrive.",
    fullStory: `Poppy arrived in September 2026 after a history of mistreatment. She is a clever, alert and opinionated Thoroughbred mare, with a lively “firecracker” personality and a softer side that appears as her confidence grows.

Trust is still developing. When she feels unsure, Poppy can become watchful and guarded, so we give her space and let her choose to approach rather than pushing for contact. Small, quiet interactions have helped her begin to relax and show her curiosity.

Poppy is still settling in and is not being rushed into a placement. Our priority is to understand what makes her feel safe, continue building her confidence and work out what kind of experienced person will suit her. The goal is the right long-term partnership, with patient handling and appropriate support—not simply finding her a home quickly.`,
  },
  {
    id: "electra",
    name: "Electra",
    status: "Under Assessment",
    sex: "Mare",
    breed: "Thoroughbred",
    journeyBegan: "2025",
    tagline: "Fiery, intelligent, and learning to trust.",
    description: "A spirited, gorgeous young mare learning confidence, body language, and trust after rehabilitating a severe leg injury.",
    storyTitle: "Electra - The Mare Who Chose to Trust",
    disciplines: [
      "Groundwork",
      "Horsemanship Education",
      "Potential Restart / Companion",
      "Trail In-Hand"
    ],
    riderLevel: "Intermediate to Experienced (Requires patient, knowledgeable horse handling).",
    height: "16.1hh",
    age: "6 years",
    colour: "Dark Bay",
    image: "/images/miss-ele.jpg",
    lookingForward: "Electra is currently under assessment as she continues her rehabilitation and confidence-building. Her physical comfort, soundness and wellbeing will guide any decisions about her future; there is no rush to decide what comes next.",
    fullStory: `Electra arrived as a young, underweight mare with rain rot and significant anxiety around people. We began with basic care, a predictable routine and quiet one-on-one time. Gradually, she started to become more comfortable, although she still needs reassurance and consistency.

During her early time with us, Electra badly injured a hind leg after running into a fence. Her recovery involved months of treatment, dressings and careful management. She made it through rehabilitation, and the scar remains a reminder of that difficult period.

Electra is now a stronger, brighter mare with plenty of personality. She can still become anxious when routines change and is most settled with her trusted handler. Her future will be guided by her physical and emotional wellbeing. For now, she remains under assessment while we continue her education and learn what will suit her best.

Care, Health & Well-being:

• Leg Rehab: Hind leg laceration fully healed and sound; monitored during daily grooming.

• Emotional Support: Thrives with predictable routines and gentle reassurance to prevent anxiety.

• Future Pathway: Ongoing groundwork and horsemanship education, with potential for restart under saddle or placement in an experienced home.`
  },
  {
    id: "kohan",
    name: "Kohan",
    status: "Under Assessment",
    sex: "Gelding",
    breed: "Thoroughbred",
    journeyBegan: "2025",
    tagline: "Not today. One step at a time.",
    description: "Curious, intelligent, and spirited. A resilient Thoroughbred warrior whose leg and comfort are being carefully monitored as he returns to ridden work.",
    storyTitle: "Kohan - The Horse Who Refused to Give Up",
    disciplines: [
      "Pleasure Riding",
      "Cross Country & Trail Hacking",
      "Groundwork & Agility",
      "Active Partnership"
    ],
    riderLevel: "Intermediate to Experienced (High-energy, active mind requiring purposeful work and consistent guidance).",
    height: "16.2hh",
    age: "7 years",
    colour: "Golden Bay",
    image: "/images/kohan.jpg",
    lookingForward: "Kohan is not currently available for rehoming. We are taking the time to see how his leg responds over the coming months as he gradually returns to ridden work and activity. His comfort, soundness, and long-term wellbeing will guide any future decisions. If his leg struggles again, he will remain safely at Hawkez Haven. There is no deadline and no pressure to find him another home.",
    fullStory: `Kohan arrived straight from the racetrack: a young Thoroughbred with a busy mind, plenty of energy and a lot to learn about life away from racing. He soon showed us his potential, but foot problems and then a serious hind-leg injury interrupted his progress.

After breaking through a fence, Kohan developed cellulitis and a severe infection. His recovery was uncertain, and there was a time when we feared we would lose him. Just as we were preparing for the worst, his condition began to improve. We continued his treatment and rehabilitation, and slowly he returned to himself.

Today, Kohan is back to enjoying life and building his fitness. He remains a spirited horse who needs an engaged, experienced partner and a sensible return to work. His future workload will depend on how his leg continues to respond.

Care, Health & Well-being:

• Leg & Soundness: His previous cellulitis injury means his leg and soundness are being monitored carefully as he returns to ridden work and activity. His workload and future plans will depend on how he responds.

• Hoof Management: Front feet managed bare and healthy with balanced trimming and mineral support.

• Energy & Activity: Requires an engaged, active partner who channels his quick mind into trail riding, cross-country, and groundwork.`
  },
  {
    id: "jasper-onyx",
    name: "Jasper & Onyx",
    status: "Permanent Resident",
    
    horseCount: 2,
    sex: "Geldings",
    breed: "Miniature Horses",
    journeyBegan: "2026",
    tagline: "The little guys with big personalities.",
    description: "Two 16-year-old, 9hh miniature geldings who have been together since foals — one cheeky and nosey, the other a quieter little teddy.",
    storyTitle: "Jasper & Onyx - The Little Guys With Big Personalities",
    disciplines: [
      "Companionship",
      "Groundwork",
      "Learning Experiences",
      "Herd Life"
    ],
    riderLevel: "Companion & Learning Experience",
    height: "9hh",
    age: "16 years",
    colour: "Jasper: Skewbald • Onyx: Black",
    image: "/images/japer-onyx-profile.png",
    lookingForward: "Jasper and Onyx are settling into life at Hawkez Haven and bringing a completely different kind of energy to the Haven. After years of big horses, we're thoroughly enjoying having some little guys around for a change.",
    fullStory: `Jasper and Onyx arrived together on 2 October 2026. These two 9hh geldings are 16 years old and have spent most of their lives side by side, but their personalities couldn't be more different.

Jasper is cheeky, vocal and endlessly nosey. He likes to know what everyone is doing and is usually first to investigate anything involving the feed room. Underneath the mischief, he's a friendly little character.

Onyx is quieter and more reserved. He prefers space, calm handling and time to get comfortable with new people and surroundings. He has PPID (Cushing's) and needs careful management, including a strict dry lot, soaked hay and beet pulp, and half a Prascend tablet daily.

Both boys are settling into life at Hawkez Haven. They're a bonded pair, and their individual needs and personalities will guide their ongoing care.

Care, Health & Well-being:

• Jasper: Current care and management will be documented as we get to know him at Hawkez Haven.

• Onyx: PPID (Cushing's) management includes a strict dry lot, soaked hay and beet pulp, and ½ a Prascend tablet daily.

• Handling: Both boys are described as sweet and non-aggressive, with neither biting nor kicking.`
  },
];

export const PERMANENT_RESIDENTS = HORSES.filter(h => h.status === "Permanent Resident");
export const REHOMING_CANDIDATES = HORSES.filter(h => h.status === "Future Rehoming Candidate");
