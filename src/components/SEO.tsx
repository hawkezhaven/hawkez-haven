import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE = "https://hawkezhaven.org";
const DEFAULT_TITLE = "Hawkez Haven – Second Chances | Horse Rescue & Rehabilitation NZ";
const DEFAULT_DESCRIPTION =
  "Hawkez Haven – Second Chances is a welfare-first horse rescue in Ashhurst, Manawatū, NZ. We rescue, rehabilitate and responsibly rehome horses.";
const AI_KEYWORDS =
  "horse rescue New Zealand, horse rescue organisation NZ, equine rescue New Zealand, horse rehabilitation NZ, rescued horse adoption NZ, adopt a rescued horse in NZ, responsible horse rehoming, equine rehabilitation, horsemanship, horse riding lessons, horse care education, groundwork, Ashhurst, North Island, Manawatu";

type Meta = { title: string; description: string; canonical?: string };

const PAGE_META: Record<string, Meta> = {
  "/": { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION },
  "/about": { title: "About Hawkez Haven | Horse Rescue & Rehabilitation NZ", description: "Learn about Hawkez Haven, founded by Heather Hawker (also known as Heather Rankin and Hawkez), and our welfare-first approach to horse rescue, rehabilitation and responsible rehoming." },
  "/founder-story": { title: "Heather Hawker | Founder of Hawkez Haven – Second Chances", description: "Read the story of Heather Hawker, also known as Heather Rankin and Hawkez, founder of Hawkez Haven – Second Chances in Ashhurst, Manawatū, New Zealand." },
  "/horses": { title: "Our Horses | Hawkez Haven Horse Rescue NZ", description: "Meet the horses of Hawkez Haven and follow their individual journeys through rescue, rehabilitation, recovery and responsible rehoming." },
  "/adoption": { title: "Horse Adoption NZ | Rescue Horse Adoption | Hawkez Haven", description: "Adopt a rescue horse in New Zealand through Hawkez Haven. Our welfare-first process matches horses with suitable homes and provides ongoing support." },
  "/adopt-lease": { title: "Adopt or Lease a Horse | Hawkez Haven – Second Chances", description: "Explore individual horse placement opportunities at Hawkez Haven. Adoption listings pause during winter because we do not rehome horses through winter, while foster, lease and grazing enquiries remain open year-round. Approved homes and welfare-led arrangements only." },
  "/adoption-care-lease-applications": { title: "Adopt or Lease a Horse – Hawkez Haven – Second Chances", description: "Apply to adopt or enquire about a care lease at Hawkez Haven. Welfare-first assessment, approved homes only, connection before correction." },
  "/sponsorship": { title: "Sponsor a Rescue Horse | Hawkez Haven NZ", description: "Support a Hawkez Haven rescue horse through sponsorship and help provide feed, veterinary care, rehabilitation and a second chance." },
  "/foster": { title: "Foster a Rescue Horse | Hawkez Haven New Zealand", description: "Find out how fostering can help a Hawkez Haven rescue horse recover, rebuild confidence and prepare for their next chapter." },
  "/volunteer": { title: "Volunteer | Hawkez Haven Horse Rescue NZ", description: "Volunteer with Hawkez Haven and help with horse care, rehabilitation, education and the day-to-day work behind a welfare-focused rescue." },
  "/education": { title: "Education & Horsemanship | Hawkez Haven NZ", description: "Explore horse education, horsemanship and practical experiences at Hawkez Haven, with welfare and understanding at the heart of every lesson." },
  "/support": { title: "Support Hawkez Haven | Help Give Horses a Second Chance", description: "Support Hawkez Haven through donations and other ways to help provide rescue horses with care, rehabilitation and a safe future." },
  "/contact": { title: "Contact Hawkez Haven | Horse Rescue New Zealand", description: "Contact Hawkez Haven about horse rescue, adoption, sponsorship, volunteering, fostering, lessons and other enquiries." },
  "/faq": { title: "Frequently Asked Questions | Hawkez Haven – Second Chances", description: "Answers about Hawkez Haven horse rescue, rehabilitation, adoption, volunteering, support and horsemanship education in New Zealand." },
  "/gift-card": { title: "Hawkez Haven Gift Cards | Give a Second Chance", description: "Give a Hawkez Haven gift card and share meaningful horse experiences while supporting welfare-first rescue and rehabilitation." },
  "/privacy": { title: "Privacy Statement | Hawkez Haven NZ", description: "Learn how Hawkez Haven collects, uses, stores and protects personal information in connection with our website, enquiries, bookings and support." },
  "/terms": { title: "Terms of Use | Hawkez Haven NZ", description: "Read the terms that apply to use of the Hawkez Haven website, enquiries, bookings, experiences, gift cards and donations." },
  "/enquire/adoption": { title: "Horse Adoption Enquiry | Hawkez Haven NZ", description: "Submit an enquiry about adopting a Hawkez Haven rescue horse and learn more about our welfare-first approved home process." },
  "/enquire/experiences": { title: "Horse Experience Enquiry | Hawkez Haven NZ", description: "Enquire about horse care, groundwork, horsemanship, riding and other practical experiences at Hawkez Haven." },
  "/enquire/foster": { title: "Foster Horse Enquiry | Hawkez Haven NZ", description: "Submit an enquiry about fostering a Hawkez Haven rescue horse and supporting their rehabilitation and next chapter." },
  "/enquire/volunteer": { title: "Volunteer Enquiry | Hawkez Haven NZ", description: "Submit an enquiry about volunteering with Hawkez Haven and helping with horse care, rehabilitation and education." },
};

const HORSE_NAMES: Record<string, string> = { rip: "Rip", haven: "Haven", pedro: "Pedro", diablo: "Diablo", khan: "Khan", kohan: "Kohan", joey: "Joey", ritz: "Ritz", electra: "Electra", kahu: "Kahu" };

const SERVICE_PAGES: Record<string, { name: string; type: string }> = {
  "/adoption": { name: "Horse Adoption", type: "Horse adoption and responsible rehoming" },
  "/foster": { name: "Foster a Rescue Horse", type: "Horse fostering and rehabilitation support" },
  "/sponsorship": { name: "Rescue Horse Sponsorship", type: "Rescue horse sponsorship and welfare support" },
  "/education": { name: "Education & Horsemanship", type: "Horse education, horsemanship and practical horse experiences" },
};

function setMeta(name: string, content: string) {
  let element = document.querySelector(`meta[name="${name}"]`);
  if (!element) { element = document.createElement("meta"); element.setAttribute("name", name); document.head.appendChild(element); }
  element.setAttribute("content", content);
}

function setProperty(property: string, content: string) {
  let element = document.querySelector(`meta[property="${property}"]`);
  if (!element) { element = document.createElement("meta"); element.setAttribute("property", property); document.head.appendChild(element); }
  element.setAttribute("content", content);
}

function setCanonical(url: string) {
  let element = document.querySelector('link[rel="canonical"]');
  if (!element) { element = document.createElement("link"); element.setAttribute("rel", "canonical"); document.head.appendChild(element); }
  element.setAttribute("href", url);
}

function setStructuredData(id: string, data: Record<string, unknown>) {
  let element = document.getElementById(id) as HTMLScriptElement | null;
  if (!element) { element = document.createElement("script"); element.id = id; element.type = "application/ld+json"; document.head.appendChild(element); }
  element.textContent = JSON.stringify(data);
}

const EDUCATION_FAQS = [
  ["Do I need horse experience?", "Not always. Horse Care Discovery, the homeschool workshop and the Family Horse Experience are suitable for beginners. Other sessions have their own experience requirements."],
  ["Are the experiences suitable for children?", "Children are welcome in suitable sessions. The Inside the Herd: The Secret Life of Horses workshop is designed for school-aged children, while family and other sessions can be adapted to suit age and confidence. Tell us the ages of everyone attending when you enquire."],
  ["Do you offer riding lessons?", "Yes. Riding lessons are available for beginners and developing riders, with lessons built around safe handling, balance, communication and the suitability of the horse. A one-off 1.5-hour lesson is also available for riders wanting a complete introduction or refresher."],
  ["What does an experience cost?", "Current introductory prices are listed on the Education & Horsemanship page. Prices may change as the programme grows, and the current price will be confirmed when you book. Some experiences are described as an experience contribution because they directly support the horses in our care."],
  ["Can I combine experiences?", "Yes. If you book Horse Care Discovery, you can also book Groundwork & Connection for a preferred future date and receive the available bundle discount. Ask about the Build Your Hawkez Haven Experience option when enquiring."],
  ["How many people can attend?", "Group sizes are kept small. The maximum number is listed for each experience."],
  ["Where are sessions held?", "All experiences take place at Hawkez Haven in Ashhurst, North Island, Manawatū, New Zealand, by appointment only."],
  ["What should I wear?", "Closed-toe shoes are required and long trousers are recommended. We will tell you about any additional safety equipment needed."],
  ["How do I book?", "Use the enquiry form on the page to tell us which experience you want, how many people are attending and your preferred dates. We'll confirm availability and payment details before your booking is finalised."],
] as const;

const VOLUNTEER_FAQS = [
  ["Where is Hawkez Haven located?", "We are based on a private property in Ashhurst, North Island, in the Manawatū region of New Zealand (just a short drive from Palmerston North). Volunteers arrange their own transport to and from the property."],
  ["Do I need previous horse experience?", "Not necessarily. We welcome enthusiastic helpers for property maintenance, gear care, and supervised horse care. For handling sensitive horses or assisting with rehabilitation groundwork, prior horse experience is valued."],
  ["What is the time commitment?", "We offer flexible volunteering opportunities. Some volunteers join us for scheduled weekend working bees, while others commit to regular weekly or fortnightly sessions."],
  ["Do you offer on-site accommodation or international placements?", "Because we are an independent, private rescue facility, we do not currently have on-site volunteer accommodation or host international exchange programs. Our roles are suited for local day volunteers."],
  ["What should I wear and bring?", "Sturdy, closed-toe footwear (work boots or paddock boots) is mandatory for safety around horses. Please wear comfortable outdoor clothing that you don't mind getting dirty, and bring a water bottle."],
] as const;


const MAIN_FAQS = [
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
] as const;

export default function SEO() {
  const { pathname } = useLocation();

  useEffect(() => {
    const horseMatch = pathname.match(/^\/horses\/([^/]+)$/);
    const horseSlug = horseMatch?.[1];
    const horseName = horseSlug ? HORSE_NAMES[horseSlug] : undefined;
    const basePath = pathname === "/shop" ? "/support" : pathname;
    const isNoIndex = pathname.startsWith("/enquire/") || pathname === "/experiences" || pathname === "/shop";
    const meta: Meta = horseName
      ? { title: `${horseName} | Hawkez Haven Horse Rescue New Zealand`, description: `Meet ${horseName}, follow their rescue, rehabilitation and second-chance journey at Hawkez Haven Horse Rescue New Zealand.`, canonical: `/horses/${horseSlug}` }
      : PAGE_META[basePath] || { title: "Hawkez Haven | Second Chances for Horses", description: DEFAULT_DESCRIPTION };

    const canonical = `${SITE}${meta.canonical || basePath}`;
    document.title = meta.title;
    setMeta("description", meta.description);
    setMeta("robots", isNoIndex ? "noindex,follow" : "index,follow");
    setMeta("keywords", AI_KEYWORDS);
    setProperty("og:title", meta.title);
    setProperty("og:description", meta.description);
    setProperty("og:url", canonical);
    setProperty("og:type", horseName ? "profile" : "website");
    setProperty("og:image", `${SITE}/images/hero-horse.jpg`);
    setProperty("og:image:type", "image/jpeg");
    setProperty("og:image:alt", `${meta.title} — Hawkez Haven`);
    setProperty("og:site_name", "Hawkez Haven");
    setProperty("og:locale", "en_NZ");
    setMeta("twitter:card", "summary_large_image");
    setMeta("twitter:title", meta.title);
    setMeta("twitter:description", meta.description);
    setMeta("twitter:image", `${SITE}/images/hero-horse.jpg`);
    setMeta("twitter:image:alt", `${meta.title} — Hawkez Haven`);
    setCanonical(canonical);

    const organisationSchema = {
      "@context": "https://schema.org",
      "@type": ["AnimalShelter", "Organization"],
      "@id": `${SITE}/#organisation`,
      name: "Hawkez Haven",
      alternateName: ["Hawkez Haven – Second Chances", "Hawkez Haven Second Chances"],
      url: SITE,
      logo: `${SITE}/images/hawkez-logo-transparent.png`,
      image: `${SITE}/images/hero-horse.jpg`,
      description: DEFAULT_DESCRIPTION,
      areaServed: "New Zealand",
      slogan: "Where Second Chances Find Their Stride",
      telephone: "+64 20 4053 6441",
      email: "hawkezhaven@gmail.com",
      address: { "@type": "PostalAddress", addressLocality: "Ashhurst", addressRegion: "Manawatū-Whanganui", addressCountry: "NZ" },
      sameAs: ["https://www.wikidata.org/wiki/Q141190304", "https://www.facebook.com/HawkezHaven"],
      founder: { "@id": `${SITE}/#heather-hawker` },
      knowsAbout: ["Horse Rescue", "Equine Rehabilitation", "Off-The-Track Thoroughbred Retraining", "Horsemanship Lessons", "Horse Welfare"],
    };

    setStructuredData("hawkez-haven-organisation-schema", organisationSchema);
    setStructuredData("hawkez-haven-founder-schema", {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE}/#heather-hawker`,
      name: "Heather Hawker",
      alternateName: ["Heather Rankin", "Hawkez"],
      jobTitle: "Founder",
      description: "Heather Hawker, also known as Heather Rankin and Hawkez, is the founder of Hawkez Haven – Second Chances, a New Zealand equine rescue, rehabilitation and responsible rehoming organisation.",
      worksFor: { "@id": `${SITE}/#organisation` },
    });
    setStructuredData("hawkez-haven-website-schema", { "@context": "https://schema.org", "@type": "WebSite", name: "Hawkez Haven", url: SITE, inLanguage: "en-NZ", description: DEFAULT_DESCRIPTION, keywords: AI_KEYWORDS, publisher: { "@id": `${SITE}/#organisation` } });
    setStructuredData("hawkez-haven-page-schema", { "@context": "https://schema.org", "@type": "WebPage", name: meta.title, url: canonical, description: meta.description, inLanguage: "en-NZ", isPartOf: { "@type": "WebSite", name: "Hawkez Haven", url: SITE }, about: pathname === "/founder-story" ? [{ "@id": `${SITE}/#organisation` }, { "@id": `${SITE}/#heather-hawker` }] : { "@id": `${SITE}/#organisation` }, keywords: AI_KEYWORDS });

    const service = SERVICE_PAGES[pathname];
    if (service) {
      setStructuredData("hawkez-haven-service-schema", {
        "@context": "https://schema.org",
        "@type": "Service",
        name: service.name,
        serviceType: service.type,
        description: meta.description,
        url: canonical,
        areaServed: "New Zealand",
        provider: { "@id": `${SITE}/#organisation`, name: "Hawkez Haven", url: SITE },
      });
    } else {
      document.getElementById("hawkez-haven-service-schema")?.remove();
    }

    if (horseName && horseSlug) {
      setStructuredData("hawkez-haven-horse-schema", { "@context": "https://schema.org", "@type": "WebPage", name: `${horseName} | Hawkez Haven Horse Rescue New Zealand`, url: canonical, description: meta.description, about: { "@type": "Animal", name: horseName, description: meta.description }, isPartOf: { "@type": "WebSite", name: "Hawkez Haven", url: SITE } });
    } else {
      document.getElementById("hawkez-haven-horse-schema")?.remove();
    }

    if (pathname === "/faq") {
      setStructuredData("hawkez-haven-main-faq-schema", { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: MAIN_FAQS.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) });
    } else {
      document.getElementById("hawkez-haven-main-faq-schema")?.remove();
    }

    if (pathname === "/education") {
      setStructuredData("hawkez-haven-education-faq-schema", { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: EDUCATION_FAQS.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) });
    } else {
      document.getElementById("hawkez-haven-education-faq-schema")?.remove();
    }

    if (pathname === "/volunteer") {
      setStructuredData("hawkez-haven-volunteer-faq-schema", { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: VOLUNTEER_FAQS.map(([question, answer]) => ({ "@type": "Question", name: question, acceptedAnswer: { "@type": "Answer", text: answer } })) });
    } else {
      document.getElementById("hawkez-haven-volunteer-faq-schema")?.remove();
    }
  }, [pathname]);

  return null;
}
