import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import {
  havenPhoto,
  joeyPhoto2,
  kahuPhoto1,
  ritzPhoto,
} from "./adopt-lease-photos.ts";

type Horse = {
  name: string;
  subtitle: string;
  placement: string;
  paragraphs: string[];
  photos: { src: string; alt: string; position: string }[];
};

const horses: Horse[] = [
  {
    name: "JOEY",
    subtitle: "20-year-old Thoroughbred gelding",
    placement: "Placement: Lease / Foster",
    paragraphs: [
      "A former Horse of the Year showjumper, Joey is now looking for a quieter chapter.",
      "His placement is suited to outings, hacks and light pleasure adventures with a calm, steady and confident partner.",
      "No groundwork placement is being offered.",
    ],
    photos: [{ src: joeyPhoto2, alt: "Joey standing in his paddock at Hawkez Haven", position: "50% 38%" }],
  },
  {
    name: "RITZ",
    subtitle: "17hh Thoroughbred gelding",
    placement: "Placement: Adoption / Trial",
    paragraphs: [
      "Current adoption contribution: Blue Foundation — $1,000–$2,500 NZD.",
      "Ritz is ready for his next chapter and is currently open for adoption applications from suitable, approved homes. He is enjoying road and river pleasure hacking, with his schooling and ridden education continuing to develop.",
      "As more education, experience and progress are invested in him, his adoption contribution tier may be reviewed to reflect that development.",
    ],
    photos: [{ src: ritzPhoto, alt: "Ritz standing in a green paddock at Hawkez Haven", position: "50% 32%" }],
  },
  {
    name: "HAVEN",
    subtitle: "14-year-old Thoroughbred mare | 16hh",
    placement: "Placement: Lease enquiries underway",
    paragraphs: [
      "Haven is an important part of our teaching programme, helping build confidence and develop positive horse-and-rider connections.",
      "We currently have prospective lessees arranging visits to meet Haven and explore whether the right partnership may be possible.",
      "Her forever home remains Hawkez Haven. Any lease arrangement will be carefully considered, with her welfare, routine and ongoing role in mind.",
    ],
    photos: [{ src: havenPhoto, alt: "Haven standing beside a young visitor at Hawkez Haven", position: "50% 10%" }],
  },
  {
    name: "KAHU",
    subtitle: "11-year-old gelding",
    placement: "Placement: Adoption / Trial",
    paragraphs: [
      "Expected availability from mid-January 2027, subject to soundness and final assessment.",
      "Further suitability and placement details will be discussed with approved applicants.",
    ],
    photos: [{ src: kahuPhoto1, alt: "Kahu grazing beside a fence at Hawkez Haven", position: "50% 38%" }],
  },
];

export default function AdoptLeasePage() {
  const isWinter = [5, 6, 7].includes(new Date().getMonth());
  const visibleHorses = horses.filter((horse) =>
    isWinter ? !horse.placement.toLowerCase().includes("adoption") : true
  );
  return (
    <div className="bg-[#f5f0e8]">
      <section className="bg-[#1a1a18] text-[#f5f0e8] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[#b8922a]">
            <span className="block h-px w-8 bg-[#b8922a]" />
            <span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">
              Adopt or Lease
            </span>
          </div>
          <h1 className="mt-6 font-serif text-5xl md:text-6xl leading-tight max-w-3xl">
            Finding the Right Fit — Hawkez Haven – Second Chances
          </h1>
          <div className="mt-8 max-w-3xl space-y-5 text-lg text-[#f5f0e8]/75 leading-relaxed">
            <p>
              At Hawkez Haven, we don&apos;t sell horses. We work to find the right homes, the
              right partnerships and the right opportunities for every horse in our care.
            </p>
            <p>
              Care, bonding, connection and trust always come first. We don&apos;t rush rehoming
              decisions or place horses simply to fill a space.
            </p>
            <p>
              Every horse here is a rescue with their own history, personality and journey.
              They&apos;ve all had time, patience, rehabilitation and work invested in helping them
              progress to where they are today.
            </p>
            <p>
              Their journey doesn&apos;t end when they leave us. It continues with their next
              person through consistency, kindness, understanding and a commitment to their ongoing
              welfare.
            </p>
            <p>
              We do not rehome horses during winter. Any horses listed for adoption are removed
              from our adoption listings for the winter months, and opportunities are only
              advertised again when conditions are suitable for the horse and a responsible
              transition can be planned.
            </p>
            <p className="text-[#f5f0e8] font-medium">Our priority is always the right match, at the right time of year.</p>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="flex items-center gap-3 mb-4">
          <span className="block h-px w-8 bg-[#b8922a]" />
          <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">
            Current Horse Opportunities
          </p>
        </div>
        {isWinter && (
          <p className="mt-6 max-w-3xl rounded-2xl border border-[#ddd4be] bg-white/70 p-5 text-sm leading-relaxed text-[#4a4a42]">
            Adoption listings are paused for winter. Hawkez Haven does not rehome horses during this season, so horses who would otherwise be listed for adoption have been temporarily removed. Foster, lease and grazing enquiries remain open throughout the year and are considered individually, with each horse's welfare and suitability guiding any arrangement.
          </p>
        )}
        <div className="grid md:grid-cols-2 gap-8 mt-10">
          {visibleHorses.map((horse) => (
            <article
              key={horse.name}
              className="bg-white rounded-3xl overflow-hidden border border-[#ddd4be]/60 shadow-sm flex flex-col"
            >
              <div className="w-full overflow-hidden">
                <img
                  src={horse.photos[0].src}
                  alt={horse.photos[0].alt}
                  loading="lazy"
                  style={{ objectPosition: horse.photos[0].position }}
                  className="block w-full aspect-[4/3] object-cover"
                />
                {horse.photos.length > 1 && (
                  <div className="grid grid-cols-2 gap-2 p-2">
                    {horse.photos.map((photo) => (
                      <img
                        key={photo.alt}
                        src={photo.src}
                        alt={photo.alt}
                        loading="lazy"
                        style={{ objectPosition: photo.position }}
                        className="block w-full aspect-[4/3] object-cover rounded-2xl"
                      />
                    ))}
                  </div>
                )}
              </div>
              <div className="p-8 flex flex-col flex-1">
                <h2 className="font-serif text-4xl text-[#1a1a18]">{horse.name}</h2>
                <p className="mt-2 text-sm font-medium text-[#4a4a42]">{horse.subtitle}</p>
                <p className="mt-4 inline-flex self-start rounded-full bg-[#ede5d4] px-4 py-2 text-xs font-semibold tracking-wide text-[#1a1a18]">
                  {horse.placement}
                </p>
                <div className="mt-5 space-y-4 text-sm md:text-base text-[#4a4a42] leading-relaxed">
                  {horse.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap gap-3">
                  <Link
                    to={`/adoption-care-lease-applications#${horse.placement.toLowerCase().includes("lease") ? "care-lease" : "adoption"}`}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#1a1a18] text-[#f5f0e8] text-sm font-medium rounded-full hover:bg-[#b8922a] transition-colors"
                  >
                    Enquire about {horse.name} <ArrowRight size={16} />
                  </Link>
                  <a
                    href="tel:+642040536441"
                    className="inline-flex items-center px-6 py-3 border border-[#1a1a18]/25 text-[#1a1a18] text-sm font-medium rounded-full hover:bg-[#ede5d4] transition-colors"
                  >
                    Call 020 4053 6441
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#ede5d4] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a18]">
            Lease &amp; Trial Arrangements
          </h2>
          <ul className="mt-8 space-y-4 text-[#4a4a42] leading-relaxed list-disc pl-6">
            <li>Lease placements are offered without a lease fee, under an approved written contract.</li>
            <li>
              Lessees are responsible for agreed ongoing costs, including farrier care, worming and
              grazing.
            </li>
            <li>
              A four-week trial period applies, subject to the individual horse&apos;s needs and
              welfare requirements.
            </li>
            <li>All placements require assessment and approval by Hawkez Haven – Second Chances.</li>
          </ul>
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a18]">Approved Homes Only</h2>
        <div className="mt-8 space-y-5 text-[#4a4a42] leading-relaxed">
          <p>
            Our horses are not simply being placed somewhere. We&apos;re looking for people who
            understand that trust takes time, relationships take work and every horse deserves a
            future built around their individual needs.
          </p>
          <p>
            We remain committed to their welfare, even after they move into a new partnership.
            Every placement is considered carefully, and our horses&apos; futures are never treated
            as disposable.
          </p>
          <p className="font-serif text-2xl text-[#1a1a18]">Connection Before Correction.</p>
          <p>
            Hawkez Haven – Second Chances
            <br />
            Where second chances find their stride. ❤️🐴
          </p>
        </div>
        <div className="mt-10 flex flex-wrap gap-4">
          <Link
            to="/adoption-care-lease-applications"
            className="inline-flex items-center gap-2 px-7 py-3 bg-[#b8922a] text-white text-sm font-medium rounded-full hover:bg-[#8c6e1e] transition-colors"
          >
            Start an enquiry <ArrowRight size={16} />
          </Link>
          <a
            href="mailto:hawkezhaven@gmail.com"
            className="inline-flex items-center px-7 py-3 border border-[#1a1a18]/25 text-[#1a1a18] text-sm font-medium rounded-full hover:bg-white transition-colors"
          >
            hawkezhaven@gmail.com
          </a>
          <a
            href="tel:+642040536441"
            className="inline-flex items-center px-7 py-3 border border-[#1a1a18]/25 text-[#1a1a18] text-sm font-medium rounded-full hover:bg-white transition-colors"
          >
            020 4053 6441
          </a>
        </div>
      </section>
    </div>
  );
}
