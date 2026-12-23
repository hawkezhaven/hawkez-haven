import { useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Download, ShieldCheck } from "lucide-react";
import EnquiryForm from "./_components/EnquiryForm.tsx";

async function downloadPdf(kind: "adoption" | "lease") {
  const mod = kind === "adoption"
    ? await import("./adoption-application-pdf.ts")
    : await import("./care-lease-application-pdf.ts");
  const bytes = Uint8Array.from(atob(mod.pdfBase64), (c) => c.charCodeAt(0));
  const url = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  const a = document.createElement("a");
  a.href = url;
  a.download = kind === "adoption"
    ? "Hawkez-Haven-Master-Adoption-Application.pdf"
    : "Hawkez-Haven-Master-Care-Lease-Agreement-and-Application.pdf";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

const process = [
  "Submit an adoption or lease application.",
  "Hawkez Haven reviews the application.",
  "Suitable applicants are contacted to arrange visits and further assessment.",
  "Property, references and suitability checks are completed where applicable.",
  "If approved, the appropriate 30-day trial arrangements are made.",
  "Following a successful trial, the appropriate permanent adoption or care lease agreement is finalised.",
];

export default function AdoptionCareLeaseApplicationsPage() {
  const [pathway, setPathway] = useState<"adoption" | "lease">(
    () => (window.location.hash === "#care-lease" ? "lease" : "adoption"),
  );
  const choose = (p: "adoption" | "lease") => {
    setPathway(p);
    document.getElementById("application-form")?.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div className="bg-[#f5f0e8]">
      <section className="bg-[#1a1a18] text-[#f5f0e8] py-24 md:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 text-[#b8922a]">
            <span className="block h-px w-8 bg-[#b8922a]" />
            <span className="text-[0.65rem] tracking-[0.18em] uppercase font-medium">Adoption &amp; Care Lease Applications</span>
          </div>
          <h1 className="mt-6 font-serif text-5xl md:text-6xl leading-tight max-w-4xl">
            Adopt or Lease a Horse – Hawkez Haven – Second Chances
          </h1>
          <div className="mt-8 max-w-3xl space-y-5 text-lg text-[#f5f0e8]/75 leading-relaxed">
            <p>At Hawkez Haven, we don&apos;t simply sell or move horses on. Care, bonding, connection and trust come first.</p>
            <p>We carefully assess every applicant and match each horse with a suitable approved home, so their journey continues with patience, consistency and kindness.</p>
            <p className="text-[#f5f0e8] font-medium">Approved homes only. Connection Before Correction. ❤️</p>
          </div>
          <p className="mt-8 text-sm text-[#f5f0e8]/60">
            Looking for current horses? <Link className="underline text-[#b8922a]" to="/adopt-lease">View Adopt or Lease listings</Link>
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid md:grid-cols-2 gap-8">
        <article id="adoption" className="bg-white rounded-3xl border border-[#ddd4be]/60 shadow-sm p-8 flex flex-col">
          <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">Pathway One – Adoption</p>
          <h2 className="mt-4 font-serif text-4xl text-[#1a1a18]">Provide a permanent home</h2>
          <p className="mt-5 text-[#4a4a42] leading-relaxed">
            For people interested in providing a permanent home to one of our rescue horses.
            Start with the Master Adoption Application &amp; Questionnaire.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <button type="button" onClick={() => choose("adoption")} className="inline-flex justify-center items-center gap-2 px-7 py-4 bg-[#b8922a] text-white text-sm font-semibold tracking-wide rounded-full hover:bg-[#8c6e1e] transition-colors cursor-pointer">
              APPLY TO ADOPT <ArrowRight size={16} />
            </button>
            <button type="button" onClick={() => downloadPdf("adoption")} className="inline-flex justify-center items-center gap-2 px-7 py-3 border border-[#1a1a18]/25 text-[#1a1a18] bg-transparent text-[#1a1a18] text-sm font-medium rounded-full hover:bg-[#ede5d4] transition-colors cursor-pointer">
              <Download size={16} /> Download Master Adoption Application &amp; Questionnaire (PDF)
            </button>
          </div>
        </article>

        <article id="care-lease" className="bg-[#1a1a18] rounded-3xl shadow-sm p-8 flex flex-col text-[#f5f0e8]">
          <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">Pathway Two – Care Lease</p>
          <h2 className="mt-4 font-serif text-4xl">Care, companionship, connection</h2>
          <p className="mt-5 text-[#f5f0e8]/75 leading-relaxed">
            Leasing allows an approved person to provide ongoing care and companionship while
            Hawkez Haven retains full legal ownership of the horse. Start with the Master Care
            Lease Agreement &amp; Application.
          </p>
          <div className="mt-8 flex flex-col gap-3">
            <button type="button" onClick={() => choose("lease")} className="inline-flex justify-center items-center gap-2 px-7 py-4 bg-[#b8922a] text-white text-sm font-semibold tracking-wide rounded-full hover:bg-[#8c6e1e] transition-colors cursor-pointer">
              ENQUIRE ABOUT LEASING <ArrowRight size={16} />
            </button>
            <button type="button" onClick={() => downloadPdf("lease")} className="inline-flex justify-center items-center gap-2 px-7 py-3 border border-[#f5f0e8]/40 text-[#f5f0e8] text-sm font-medium rounded-full hover:bg-white/10 transition-colors cursor-pointer">
              <Download size={16} /> Download Master Care Lease Agreement &amp; Application (PDF)
            </button>
          </div>
        </article>
      </section>

      <section className="bg-[#ede5d4] py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-4xl md:text-5xl text-[#1a1a18]">Our Application Process</h2>
          <ol className="mt-10 space-y-5">
            {process.map((step, i) => (
              <li key={step} className="flex gap-4 items-start">
                <span className="shrink-0 w-9 h-9 rounded-full bg-[#1a1a18] text-[#b8922a] flex items-center justify-center font-serif">{i + 1}</span>
                <p className="pt-1.5 text-[#4a4a42] leading-relaxed">{step}</p>
              </li>
            ))}
          </ol>
          <p className="mt-10 font-medium text-[#1a1a18]">
            Submitting an application does not guarantee approval or placement.
          </p>
          <div className="mt-8 bg-white/70 rounded-2xl p-6 text-[#4a4a42] leading-relaxed space-y-3">
            <p className="flex gap-2"><ShieldCheck className="text-[#b8922a] shrink-0" size={20} />
              <span>Your application is sent directly to the Hawkez Haven team. Private applicant information and completed applications are never displayed publicly.</span></p>
            <p>
              The 30-Day Trial Placement &amp; Transition Agreement, Master Adoption Agreement &amp;
              Contract (Approved Home Only), and Guardian Adoption &amp; Transition Framework are
              issued or shared at the appropriate stage after assessment and approval. They are not
              public application forms or public downloads.
            </p>
          </div>
        </div>
      </section>

      <section id="application-form" className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">
          {pathway === "adoption" ? "Pathway One – Adoption" : "Pathway Two – Care Lease"}
        </p>
        <h2 className="mt-4 font-serif text-4xl md:text-5xl text-[#1a1a18]">
          {pathway === "adoption" ? "Apply to Adopt" : "Enquire About Leasing"}
        </h2>
        <div className="mt-6 text-[#4a4a42] leading-relaxed space-y-3">
          <p>
            1. Download and complete the {pathway === "adoption"
              ? "Master Adoption Application & Questionnaire"
              : "Master Care Lease Agreement & Application"} PDF above, exactly as provided.
          </p>
          <p>
            2. Submit the secure form below so we know your application is coming, then email your
            completed PDF to{" "}
            <a className="underline text-[#b8922a]" href={`mailto:hawkezhaven@gmail.com?subject=${encodeURIComponent(pathway === "adoption" ? "Master Adoption Application" : "Master Care Lease Application")}`}>
              hawkezhaven@gmail.com
            </a>.
          </p>
        </div>
        <div className="mt-8 flex gap-3">
          <button type="button" onClick={() => setPathway("adoption")} className={`px-5 py-2.5 rounded-full text-sm font-medium cursor-pointer ${pathway === "adoption" ? "bg-[#1a1a18] text-[#f5f0e8]" : "border border-[#1a1a18]/25 text-[#1a1a18] bg-transparent"}`}>Adoption</button>
          <button type="button" onClick={() => setPathway("lease")} className={`px-5 py-2.5 rounded-full text-sm font-medium cursor-pointer ${pathway === "lease" ? "bg-[#1a1a18] text-[#f5f0e8]" : "border border-[#1a1a18]/25 text-[#1a1a18] bg-transparent"}`}>Care Lease</button>
        </div>
        <div className="mt-8">
          <EnquiryForm
            key={pathway}
            subject={pathway === "adoption"
              ? "Master Adoption Application – Hawkez Haven"
              : "Master Care Lease Application – Hawkez Haven"}
            serverSend
            fields={[
              { id: "horse", label: "Which horse are you applying for? (or 'open to guidance')" },
              { id: "experience", label: "Your horse experience" },
              { id: "setup", label: "Your property setup (fencing, shelter, pasture size, location)" },
              { id: "pdf", label: "Have you completed the PDF application to email to hawkezhaven@gmail.com?", type: "select", options: ["Yes – completed PDF will be emailed", "Not yet – please contact me first"] },
            ]}
          />
        </div>
        <p className="mt-10 text-sm text-[#4a4a42]">
          Hawkez Haven – Second Chances · Connection Before Correction. ❤️ ·{" "}
          <a className="underline" href="tel:+642040536441">020 4053 6441</a>
        </p>
      </section>
    </div>
  );
}
