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
    sex: "Colt",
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
    image: "/images/ritz.jpg",
    lookingForward: "Ritz is continuing his rehabilitation and education. His future placement will be matched to an intermediate handler who understands sensitive Thoroughbreds.",
    fullStory: `At 17hh, Ritz is hard to miss. Before arriving at Hawkez Haven, he had found himself in a partnership that wasn't the right fit. He was described as difficult, but we found a sensitive, intelligent Thoroughbred who needed clear boundaries and a confident person he could trust.

With patient, consistent handling, Ritz began to relax and show his softer side. He enjoys quiet one-on-one road rides and trail adventures, and is less suited to repetitive arena schooling.

Ritz is continuing his education and is a future rehoming candidate. His eventual home will need an intermediate, calm and confident handler who understands sensitive Thoroughbreds and values connection before correction.

**Care & management:** Benefits from varied work, clear and kind boundaries, regular farrier and dental care, and suitable paddock turnout.`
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
      "Groundwork",
      "Companionship",
      "Light Hacking"
    ],
    riderLevel: "Confident Beginner to Experienced Home (Companionship & Light Duties)",
    height: "16.1hh - 16.2hh",
    age: "20 years",
    colour: "Dapple Liver Bay",
    image: "/images/joey-story.jpg",
    lookingForward: "Joey is available for the right foster or long-term lease arrangement. He will remain a Hawkez Haven horse, with the rescue retaining his ownership and providing a safety net if his circumstances ever change. We are looking for a kind, knowledgeable home that will value his comfort, experience, and gentle nature.",
    fullStory: `Joey, formerly known as Rampant, is a 20-year-old Thoroughbred with an impressive history that includes racing and showjumping at Horse of the Year. Years of work have taken a toll on his feet, and when he arrived he was uncomfortable even walking across the paddock.

With attentive farrier care, hoof support and careful management, Joey's comfort improved and his playful personality returned. He now enjoys light activity, quiet hacks, groundwork and companionship.

Joey is available for the right foster or long-term lease home. He remains a Hawkez Haven horse and will always have the security of returning to us if circumstances change.

**Care & management:** Needs regular, attentive farrier care and ongoing mineral support. He can benefit from hoof boots or pads on hard or stony ground and requires careful grazing management due to sensitivity to lush, high-sugar grass. He is not suited to jumping, competition or intense schooling.`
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
    fullStory: `Jasper and Onyx arrived at Hawkez Haven on 2 October 2026, beginning a new chapter after spending their lives together.

These two little guys may only stand 9hh, but they've already made themselves very much at home.

They were raised together from foals and have spent their 16 years side by side. They had also spent many years grazing alongside a much larger horse, so being surrounded by the big horses at Hawkez Haven isn't entirely new territory for them — although when you're only 9hh, some of these horses must look absolutely enormous!

These two couldn't be more different in personality.

Jasper is the little shit of the family. 😂

He's cheeky, vocal and incredibly nosey, and somehow seems to know exactly what you're doing at all times.

Those beady little eyes spying through the gaps in his Bob Marley hairdo are constantly watching your every move.

And heaven forbid you walk into the feed room.

Because Jasper knows.

You can practically feel those eyes following you as you disappear inside, and when you come back out, he's already waiting to see what you've got.

Jasper was an orphan, which may explain a little of the sassiness that comes with him. He's definitely got a personality of his own and isn't afraid to let you know about it.

Underneath all that cheekiness, though, he's a quiet, loving little sweetheart.

And yes... he is absolutely convinced that whatever is happening around Hawkez Haven probably involves him. 😂

Onyx is quite the opposite.

He's more reserved, uncertain and a little wary, and he's not particularly interested in being fussed over when everything around him is busy.

He doesn't really enjoy lots of noise, attention or being approached when he feels enclosed. He much prefers having some space around him and the opportunity to take things in at his own pace.

And honestly, we completely understand that.

Onyx has recently been diagnosed with PPID (Cushing's) and needs careful management. His current care includes a strict dry lot, soaked hay and beet pulp, along with ½ a Prascend tablet daily.

Onyx is a little more weary than Jasper, particularly with all the changes that come with a new environment — new smells, new routines and suddenly finding himself surrounded by horses many times his size.

But underneath that cautious, slightly stand-offish exterior is a very sweet little teddy bear.

Give him some quiet one-on-one time, when things aren't busy and noisy, and he quickly realises that perhaps all this attention isn't so bad after all.

He's already showing us that softer side.

He'll neigh to us in the morning and is often waiting at the gate, ready to see what's happening.

He does like a good pat.

That is...

Until Jasper decides his turn is over. 😂

Jasper will push past him, lean into him just enough to knock him off balance, and eventually Onyx gets fed up and walks away.

Because apparently even at 16 years old, sibling politics are still alive and well.

There's always one in the family.

The one who loves the spotlight, needs to know what's happening and believes every human interaction should probably involve them.

And then there's the quiet one who'd rather stand back, watch everything from the sidelines and decide for himself when he's ready to join in.

That's Jasper and Onyx.

Two little geldings who have spent their lives together, each with a completely different personality, now beginning a new chapter at Hawkez Haven.

They've already brought something completely different to the Haven.

After years of having big horses around us, Hawkez Haven is thoroughly enjoying having some little guys for a change. 😂❤️

They may only stand 9hh, but they've already made it very clear that their personalities are anything but miniature.

Tiny bodies. Huge personalities. And two very special little characters finding their feet at Hawkez Haven.

Care, Health & Well-being:

• Jasper: Current care and management will be documented as we get to know him at Hawkez Haven.

• Onyx: PPID (Cushing's) management includes a strict dry lot, soaked hay and beet pulp, and ½ a Prascend tablet daily.

• Handling: Both boys are described as sweet and non-aggressive, with neither biting nor kicking.`
  },
];

export const PERMANENT_RESIDENTS = HORSES.filter(h => h.status === "Permanent Resident");
export const REHOMING_CANDIDATES = HORSES.filter(h => h.status === "Future Rehoming Candidate");
