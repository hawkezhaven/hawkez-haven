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
    fullStory: `Rip arrived in 2021 severely underweight and in poor condition, with neglected feet, dental needs, worms, rain rot and an infected tailbone. He was also deeply unsure of people and the world around him.

We gave him time, consistent care and no pressure. With patient handling, his health and confidence gradually returned. The bond that grew between us was strengthened further after we lost Turbo, his paddock companion.

Rip became the foundation horse of Hawkez Haven. He taught us the value of patience, trust and looking beyond what we see on the surface. He is a permanent resident and will always call Hawkez Haven home.

**Care & management:** Benefits from a predictable routine, calm handling, regular farrier care and clean, breathable rugging in wet weather due to skin sensitivities.`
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
    fullStory: `Haven came to Hawkez Haven needing clear, consistent boundaries and people she could trust. At first she could be pushy around people and the herd, but we recognised a mare who needed calm leadership rather than force.

With time, patience and consistent handling, Haven learned to work with people instead of feeling she had to take charge. She is now affectionate and trustworthy, and enjoys road and trail riding as well as groundwork and helping with teaching experiences.

Haven is available for a suitable **6–12 month lease**. She remains owned by Hawkez Haven, and any extension would be by mutual agreement and guided by her wellbeing.

**Care & management:** Does best with calm, consistent handling, clear boundaries, regular farrier care and normal herd turnout.`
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
    fullStory: `Affectionately known as Big Red, Pedro arrived with a strong personality and a habit of doing things his own way. He needed patient, consistent handling and clear boundaries to learn that working with people could be easier than pushing against them.

Over time, he became the gentle, kind horse we know today. Pedro has helped people build confidence through pleasure riding, trail rides and groundwork, and has become a valued member of the Hawkez Haven team.

Pedro is now in a one-year lease home. He remains a Hawkez Haven horse and is not available for outright sale. If his circumstances change, he has a home to return to.

**Care & management:** Thrives on a predictable routine, consistent handling, herd turnout and regular farrier care.`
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
    image: "/images/diablo.jpg",
    lookingForward: "Diablo will remain a permanent member of Hawkez Haven, growing up alongside our herd and completing his education at his own pace.",
    fullStory: `Diablo arrived as an unwanted young colt who had not yet begun his education. He may be smaller than expected, but he makes up for it with confidence, cheek and a huge personality.

He developed a windsucking habit and suffered a serious bout of colic in January 2026, but recovered and has continued to grow and learn. He has been backed with his handler and is developing his groundwork and handling skills at his own pace.

Diablo is a permanent Hawkez Haven resident. There is no pressure for him to become anything other than the horse he is.

**Care & management:** His diet and grazing are managed with his digestive history in mind. He continues with age-appropriate groundwork and education.`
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
    fullStory: `Khan arrived carrying a significant wound to the bulb of his front hoof, extensive scarring, rain rot and a loss of condition. The hoof wound was found to be much older than first understood and required months of careful treatment.

As his wounds healed and his condition improved, Khan's affectionate personality came through. Known around the Haven as our “paddock Labrador”, he loves being with his people and is happiest enjoying quiet farm and trail hacks rather than arena work or jumping.

Khan is a permanent resident and has found his home at Hawkez Haven. His scars are part of his history, not a measure of his worth.

**Care & management:** His old wounds and scars are monitored during routine care. He is sensitive about rugging following past skin problems and does best with lightweight, breathable protection when needed.`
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
    fullStory: `Kahu arrived at Hawkez Haven alongside Khan, severely underweight and in poor condition. He was withdrawn, uninterested in food or company, and seemed to have lost his spark.

With small, frequent feeds, patient care and gentle grooming, Kahu slowly began to recover. One day, after months of quiet progress, he greeted us with a whinny and joyful canter around the paddock. It was the moment we saw his personality and enthusiasm return.

Today, Kahu is a gentle, loyal horse with an athletic side and plenty of potential. He is looking for an experienced, patient home that values trust and partnership and understands that he can be sensitive around his girth due to a history of stomach ulcers.

**Home sought:** An intermediate, knowledgeable home with calm, consistent handling. Kahu's wellbeing and a suitable long-term match come first.`
  },
  {
    id: "ritz",
    name: "Ritz",
    status: "Future Rehoming Candidate",
    sex: "Gelding",
    breed: "Thoroughbred",
    journeyBegan: "2026",
    tagline: "A big personality who learned the value of clear boundaries.",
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
    image: "/images/ritz.jpg",
    lookingForward: "Ritz is continuing his rehabilitation and education. His future placement will be matched to an intermediate handler who understands sensitive Thoroughbreds.",
    fullStory: `At 17hh, Ritz is hard to miss. He came to Hawkez Haven after his previous owners, who loved him dearly and treated him like a king, found themselves facing behaviours they had not been properly prepared for. The circumstances surrounding his sale were not as represented, and they were left managing a very big horse with some challenging habits.

Ritz had learned to put himself in charge around the people handling him. At his size, that can quickly become unsafe. With calm, firm handling, clear boundaries and consistency, he began to understand that he did not need to manage the humans around him — he could trust them to lead.

Ritz responds best to confident, fair handling. He enjoys quiet one-on-one road rides and trail adventures, and is less suited to repetitive arena schooling. His future home will need an experienced, calm and confident handler who understands that horses need clear boundaries as well as kindness, and should feel safe with the person setting those boundaries.

**Care & management:** Benefits from consistent handling, clear and kind boundaries, regular farrier and dental care, and suitable paddock turnout.`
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
    tagline: "A champion who's earned the quieter things in life.",
    description: "Our 20-year-old veteran Thoroughbred and former Horse of the Year showjumper, now enjoying semi-retirement and available for the right foster or long-term lease home.",
    storyTitle: "Joey - Retirement on His Own Terms",
    disciplines: [
      "Pleasure Riding",
      "Companionship",
      "Light Hacking"
    ],
    riderLevel: "Suitable light rider (quiet strolls and light duties only; no groundwork or retraining).",
    height: "16.1hh - 16.2hh",
    age: "20 years",
    colour: "Dapple Liver Bay",
    image: "/images/joey-story.jpg",
    lookingForward: "Joey is available for the right foster or long-term lease arrangement. He will remain a Hawkez Haven horse, with the rescue retaining his ownership and providing a safety net if his circumstances ever change. We are looking for a kind, knowledgeable home that will value his comfort, experience, and gentle nature.",
    fullStory: `Joey, formerly known as Rampant, is a 20-year-old Thoroughbred whose impressive history includes racing and showjumping at Horse of the Year. He's given plenty over the years, and now it's his turn to enjoy the quieter things in life.

Joey is not looking for a new career, more schooling or another round of groundwork. That chapter is closed. He's ready for light duties, gentle outings and the occasional stroll with a friend.

Picture a quiet ride with a suitable light rider, taking in the scenery, enjoying the fresh air and each other's company. No pressure, no expectations and nowhere in particular to be. Just two best mates enjoying the moment.

Joey's previous history includes abandonment and very poor hoof care. The effects of that history are something we continue to manage, with his comfort and quality of life remaining our priority. He is comfortable enjoying the longer grass, and we have been careful to monitor what works best for him.

Joey is available for the right foster or long-term lease home only. He is not available for adoption and will always remain a Hawkez Haven horse, with the security of returning to us if circumstances change.

**Care & management:** Needs regular, attentive farrier care and ongoing support to maintain his comfort. He is suited to light activity only, with no groundwork, retraining, jumping, competition or intense schooling.`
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
    fullStory: `Poppy arrived at Hawkez Haven in September 2026 after a history of mistreatment. She is a clever, alert and opinionated mare who is still learning that people can be safe and consistent.

She can be wary when she is unsure, but her softer, curious side is beginning to show when she is given space and time. Building trust is the priority; we do not rush her or set deadlines for her progress.

Poppy is still settling in and is not yet ready for rehoming. As we get to know her, we will assess what kind of handling, education and future partnership will suit her best. A confident person with experienced adult support may be considered when she is ready.

**For now:** Poppy's job is to settle, feel safe and let us learn who she is.`,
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
    fullStory: `Electra arrived alongside Diablo underweight, affected by rain rot and very anxious around people. With improved care, a steady routine and patient one-on-one handling, she gradually began to build confidence.

During her early time with us, Electra injured her hind leg after running into a fence. The injury required months of treatment and rehabilitation. Her leg has since healed, but her confidence and ongoing comfort remain important parts of her assessment.

Electra is a spirited, intelligent mare with plenty of personality. She is still learning to trust and responds best to familiar people, predictable routines and calm reassurance.

She remains under assessment and is not currently being offered for rehoming. Any future plans, including a possible restart under saddle or companion placement, will depend on her soundness and wellbeing.`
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
    fullStory: `Kohan arrived straight from the racetrack as a bright, high-energy young Thoroughbred who needed help adjusting to life beyond racing. He initially struggled with severe thrush in a front foot, which improved with treatment and careful hoof management.

Later, a serious hind-leg injury led to cellulitis and a prolonged, uncertain recovery. At one point we prepared to say goodbye, but Kohan made an unexpected turnaround. He recovered, regained his condition and his lively personality returned.

Kohan is now being brought back into work gradually while we monitor his leg and overall comfort. He is not currently available for rehoming. His future will be guided by how he responds, with no pressure to push his recovery.

**Care & management:** His previous leg injury requires ongoing monitoring as activity increases. His workload will be adjusted to suit his comfort and soundness.`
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
    fullStory: `Jasper and Onyx are 16-year-old miniature geldings who have been together since they were foals. Both stand around 9hh, but their personalities are anything but small.

Jasper is cheeky, vocal and nosey. He likes to know what everyone is doing and is usually first to investigate. Onyx is quieter and more reserved, preferring a little space and a calm approach. Given time and a quiet moment, he enjoys gentle attention.

Onyx has PPID (Cushing's) and needs careful daily management. The boys are permanent Hawkez Haven residents and are settling into life with the herd.

**Care & management:**
- **Onyx:** Strict dry-lot management, soaked hay and beet pulp, and ½ a Prascend tablet daily. His history of laminitis means his diet and grazing need close management.
- **Jasper:** Routine care and management as we continue getting to know him.
- **Both:** Benefit from calm handling and space to approach in their own time.`
  },
];

export const PERMANENT_RESIDENTS = HORSES.filter(h => h.status === "Permanent Resident");
export const REHOMING_CANDIDATES = HORSES.filter(h => h.status === "Future Rehoming Candidate");
