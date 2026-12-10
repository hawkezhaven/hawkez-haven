import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const contactBody = `<main><article><h1>Contact Hawkez Haven</h1><p>Hawkez Haven is based at 117 North Street, Ashhurst, <strong>North Island</strong>, Manawatū 4810, New Zealand. Visits are by appointment only.</p><h2>Find Hawkez Haven</h2><p>117 North Street, Ashhurst, <strong>North Island</strong>, Manawatū 4810, New Zealand</p><iframe title="Map showing Hawkez Haven at 117 North Street, Ashhurst, North Island, Manawatū" src="https://www.google.com/maps?q=117+North+Street,+Ashhurst,+Manawatu+4810,+New+Zealand&amp;output=embed" width="100%" height="380" style="border:0;max-width:100%;" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe><p><a href="https://www.google.com/maps/search/?api=1&amp;query=117+North+Street%2C+Ashhurst%2C+Manawatu+4810%2C+New+Zealand">Open in Google Maps</a></p><p>Contact us about horse rescue, adoption, sponsorship, volunteering, fostering, lessons and other enquiries.</p></article></main>`;

const contactPath = resolve("dist", "contact", "index.html");
try {
  const html = await readFile(contactPath, "utf8");
  const updated = html.replace(/<div id="root">[\s\S]*?<\/div>/, `<div id="root">${contactBody}</div>`);
  await writeFile(contactPath, updated, "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const educationPath = resolve("dist", "education", "index.html");
const educationFaqs = [
  ["Do I need horse experience?", "Not always. Horse Care Discovery, the homeschool workshop and the Family Horse Experience are suitable for beginners. Other sessions have their own experience requirements."],
  ["Are the experiences suitable for children?", "Children are welcome in suitable sessions. The Inside the Herd: The Secret Life of Horses workshop is designed for school-aged children, while family and other sessions can be adapted to suit age and confidence. Tell us the ages of everyone attending when you enquire."],
  ["Do you offer riding lessons?", "Yes. Riding lessons are available for beginners and developing riders, with lessons built around safe handling, balance, communication and the suitability of the horse. A one-off 1.5-hour lesson is also available for riders wanting a complete introduction or refresher."],
  ["What does an experience cost?", "Current introductory prices are listed on the Education & Horsemanship page. Prices may change as the programme grows, and the current price will be confirmed when you book. Some experiences are described as an experience contribution because they directly support the horses in our care."],
  ["Can I combine experiences?", "Yes. If you book Horse Care Discovery, you can also book Groundwork & Connection for a preferred future date and receive the available bundle discount. Ask about the Build Your Hawkez Haven Experience option when enquiring."],
  ["How many people can attend?", "Group sizes are kept small. The maximum number is listed for each experience."],
  ["Where are sessions held?", "All experiences take place at Hawkez Haven in Ashhurst, North Island, Manawatū, New Zealand, by appointment only."],
  ["What should I wear?", "Closed-toe shoes are required and long trousers are recommended. We will tell you about any additional safety equipment needed."],
  ["How do I book?", "Use the enquiry form on the page to tell us which experience you want, how many people are attending and your preferred dates. We'll confirm availability and payment details before your booking is finalised."],
];
const faqJson = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: educationFaqs.map(([question, answer]) => ({
    "@type": "Question",
    name: question,
    acceptedAnswer: { "@type": "Answer", text: answer },
  })),
});
const faqBody = `<section><h2>Frequently Asked Questions</h2><dl>${educationFaqs.map(([question, answer]) => `<dt><strong>${question}</strong></dt><dd>${answer}</dd>`).join("")}</dl></section>`;
try {
  const html = await readFile(educationPath, "utf8");
  const updated = html
    .replace(/<title>[\s\S]*?<\/title>/i, "<title>Horse Riding &amp; Horsemanship Manawatū | Hawkez Haven</title>")
    .replace(/<meta\s+name=["']description["'][^>]*>/i, '<meta name="description" content="Horse riding lessons, groundwork, horse care and horsemanship experiences at Hawkez Haven in Ashhurst, North Island, Manawatū, New Zealand." />')
    .replace(/Horse Education &amp; Experiences \| Hawkez Haven NZ/g, "Horse Riding &amp; Horsemanship Manawatū | Hawkez Haven")
    .replace(/<h1>[\s\S]*?<\/h1>/i, "<h1>Education &amp; Horsemanship</h1>")
    .replace(/<\/main>/i, `${faqBody}</main>`)
    .replace(/<\/head>/i, `<script id="hawkez-haven-education-faq-schema" type="application/ld+json">${faqJson}</script>\n</head>`);
  await writeFile(educationPath, updated, "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}


const mainFaqs = [
  [
    "What is Hawkez Haven – Second Chances?",
    "Hawkez Haven – Second Chances is a New Zealand equine rescue, rehabilitation, education and responsible rehoming organisation. Our approach is welfare-first, giving horses time, care, connection and genuine second chances."
  ],
  [
    "Where is Hawkez Haven located?",
    "Hawkez Haven is based in Ashhurst, North Island, Manawatū, New Zealand. We work with suitable homes and supporters beyond the local area as well."
  ],
  [
    "What types of horses does Hawkez Haven help?",
    "Every horse is considered as an individual. Hawkez Haven works with horses who need rescue, rehabilitation or a carefully considered next chapter, including horses affected by neglect, injury, difficult experiences, or the challenges of life after racing. Some horses may be senior, companion-only or have ongoing physical limitations."
  ],
  [
    "How does adoption work?",
    "The process begins with learning about the horse and submitting an enquiry. Hawkez Haven then considers your experience, setup, goals and the life you can offer, discusses suitability, arranges a visit where appropriate, and formalises an adoption agreement when everyone is confident the match is right."
  ],
  [
    "What happens if an adopter can no longer keep the horse?",
    "Hawkez Haven's first priority is making sure the horse remains safe. If circumstances change and an adopter can no longer keep their horse, the adopter must contact Hawkez Haven rather than simply selling, giving away or passing the horse on without communication. The adopter can have two options, depending on the circumstances: the horse can be returned to Hawkez Haven for assessment and the next appropriate placement to be considered, or the adopter may be able to help Hawkez Haven find a suitable new home themselves, provided the proposed home is approved and is willing to enter into the same required agreements and welfare conditions. Any new placement must continue to protect the horse's welfare and maintain the information and history needed to safely track its future. The aim is not to prevent an adopter from ever finding another home for their horse. The aim is to prevent a Hawkez Haven horse from disappearing into an unknown chain of homes where nobody knows where it has gone or what has happened to it."
  ],
  [
    "How can I volunteer?",
    "You can learn about current volunteer roles and submit an enquiry through the Volunteer page. Roles can include horse care and husbandry, rehabilitation support, gear and yard care, and session support."
  ],
  [
    "How can I donate?",
    "You can support Hawkez Haven through the Support page, which includes options for one-off giving and specific needs such as hay, feed, veterinary care, hoof care and equipment."
  ]
];
const faqPagePath = resolve("dist", "faq", "index.html");
try {
  const html = await readFile(faqPagePath, "utf8");
  const faqSchema = JSON.stringify({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: mainFaqs.map(([question, answer]) => ({
      "@type": "Question",
      name: question,
      acceptedAnswer: { "@type": "Answer", text: answer },
    })),
  });
  const scriptTag = `<script id="hawkez-haven-main-faq-schema" type="application/ld+json">${faqSchema}</script>\n</head>`;
  const updated = html.includes("hawkez-haven-main-faq-schema")
    ? html.replace(/<script id="hawkez-haven-main-faq-schema"[\s\S]*?<\/script>/i, scriptTag.split("\n")[0])
    : html.replace("</head>", scriptTag);
  await writeFile(faqPagePath, updated, "utf8");
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}

const servicePages = {
  "/adoption": {
    name: "Horse Adoption",
    serviceType: "Horse adoption and responsible rehoming",
    description: "Welfare-first horse adoption and responsible rehoming through careful matching, approved homes and ongoing support.",
  },
  "/foster": {
    name: "Rescue Horse Foster Program",
    serviceType: "Rescue horse fostering",
    description: "A supported foster pathway giving rescue horses a safe, suitable home while they wait for the right permanent placement.",
  },
  "/sponsorship": {
    name: "Rescue Horse Sponsorship",
    serviceType: "Horse rescue sponsorship",
    description: "Horse sponsorship that helps provide feed, veterinary care, farrier care, rehabilitation and ongoing welfare.",
  },
  "/education": {
    name: "Horse Education and Horsemanship",
    serviceType: "Horse education and horsemanship experiences",
    description: "Horse care, groundwork, horsemanship and practical education focused on welfare, safety, understanding and connection.",
  },
};

const organisation = {
  "@type": ["AnimalShelter", "Organization"],
  "@id": "https://hawkezhaven.org/#organisation",
  name: "Hawkez Haven",
  alternateName: ["Hawkez Haven – Second Chances", "Hawkez Haven Second Chances"],
  url: "https://hawkezhaven.org/",
  logo: "https://hawkezhaven.org/images/hawkez-logo-transparent.png",
  image: "https://hawkezhaven.org/images/hero-horse.jpg",
  description: "Independent New Zealand equine rescue, rehabilitation, responsible rehoming and connection-based horsemanship organisation.",
  areaServed: { "@type": "Country", name: "New Zealand" },
  slogan: "Where Second Chances Find Their Stride",
  email: "hawkezhaven@gmail.com",
  telephone: "+64 20 4053 6441",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Ashhurst",
    addressRegion: "Manawatū-Whanganui",
    addressCountry: "NZ",
  },
  sameAs: ["https://www.facebook.com/HawkezHaven", "https://www.wikidata.org/wiki/Q141190304"],
  knowsAbout: ["Horse Rescue", "Equine Rehabilitation", "Off-The-Track Thoroughbred Retraining", "Horsemanship Lessons", "Horse Welfare"],
};

for (const [path, service] of Object.entries(servicePages)) {
  const file = resolve("dist", path.slice(1), "index.html");
  try {
    const html = await readFile(file, "utf8");
    const schemaMatch = html.match(/<script id="hawkez-haven-prerendered-schema" type="application\/ld\+json">([\s\S]*?)<\/script>/i);
    if (!schemaMatch) continue;

    const schema = JSON.parse(schemaMatch[1]);
    const graph = Array.isArray(schema["@graph"]) ? schema["@graph"] : [];
    const orgIndex = graph.findIndex((item) => item["@id"] === organisation["@id"]);
    if (orgIndex >= 0) graph[orgIndex] = { ...graph[orgIndex], ...organisation };
    else graph.push(organisation);

    const serviceId = `https://hawkezhaven.org${path}#service`;
    const serviceNode = {
      "@type": "Service",
      "@id": serviceId,
      name: service.name,
      serviceType: service.serviceType,
      description: service.description,
      url: `https://hawkezhaven.org${path}`,
      provider: { "@id": organisation["@id"] },
      areaServed: organisation.areaServed,
    };
    const serviceIndex = graph.findIndex((item) => item["@id"] === serviceId);
    if (serviceIndex >= 0) graph[serviceIndex] = serviceNode;
    else graph.push(serviceNode);

    const updatedSchema = JSON.stringify({ "@context": "https://schema.org", "@graph": graph });
    const updatedHtml = html.replace(schemaMatch[0], `<script id="hawkez-haven-prerendered-schema" type="application/ld+json">${updatedSchema}</script>`);
    await writeFile(file, updatedHtml, "utf8");
  } catch (error) {
    if (error.code !== "ENOENT") throw error;
  }
}

console.log("Verified Contact map prerender, Education FAQ content, and strengthened prerendered organization and service schema.");
