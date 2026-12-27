import { Link } from "react-router-dom";
import { Mail, Phone } from "lucide-react";
import { trackEvent } from "@/lib/analytics";

export default function Footer() {
  return (
    <footer className="bg-[#1a1a18] text-[#f5f0e8] mt-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 grid gap-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div className="max-w-sm">
          <img src="/images/hawkez-logo-black-gold.png" alt="Hawkez Haven – Second Chances" loading="lazy" className="w-full max-w-[360px] h-auto object-contain" />
          <p className="mt-6 text-sm text-[#f5f0e8]/70 leading-relaxed">A New Zealand horse rescue, rehabilitation, education and rehoming service. Every horse in our care is given the time, space and love to find their stride again.</p>
        </div>

        <div>
          <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">Explore</p>
          <ul className="mt-5 space-y-3">
            {[{ label: "About Us", href: "/about" }, { label: "Meet the Founder", href: "/founder-story" }, { label: "The Horses’ Hall of Respect", href: "/hall-of-respect" }, { label: "Meet Our Horses", href: "/horses" }, { label: "Horse Adoption", href: "/adoption" }, { label: "Sponsorship", href: "/sponsorship" }, { label: "Foster Program", href: "/foster" }].map(({ label, href }) => <li key={href}><Link to={href} className="text-sm text-[#f5f0e8]/75 hover:text-[#b8922a] transition-colors">{label}</Link></li>)}
          </ul>
        </div>

        <div>
          <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">Get Involved</p>
          <ul className="mt-5 space-y-3">
            {[{ label: "Volunteer", href: "/volunteer" }, { label: "Education & Horsemanship", href: "/education" }, { label: "Support & Donate", href: "/support" }, { label: "Gift Cards", href: "/gift-card" }, { label: "The Hub", href: "/hub" }, { label: "Privacy Statement", href: "/privacy" }, { label: "Terms of Use", href: "/terms" }].map(({ label, href }) => <li key={label}><Link to={href} className="text-sm text-[#f5f0e8]/75 hover:text-[#b8922a] transition-colors">{label}</Link></li>)}
          </ul>
        </div>

        <div>
          <p className="text-[0.65rem] tracking-[0.18em] uppercase font-medium text-[#b8922a]">Get in Touch</p>
          <ul className="mt-5 space-y-4 text-sm text-[#f5f0e8]/75">
            <li>
              <p className="text-[0.6rem] tracking-widest uppercase text-[#f5f0e8]/50">Find us online</p>
              <div className="mt-2 flex flex-col gap-1.5">
                <a href="https://www.facebook.com/hawkezhavensecondchances" target="_blank" rel="noopener noreferrer" onClick={() => trackEvent("facebook_click", { location: "footer", destination: "hawkez_haven" })} className="hover:text-[#b8922a] transition-colors">Facebook — Hawkez Haven – Second Chances</a>
                <a href="https://www.youtube.com/@HawkezHaven" target="_blank" rel="noopener noreferrer" className="hover:text-[#b8922a] transition-colors">YouTube — @HawkezHaven</a>
                <a href="https://horse.work/provider/hawkez-haven-ashhurst" target="_blank" rel="noopener noreferrer" className="hover:text-[#b8922a] transition-colors">horse.work — Hawkez Haven, Ashhurst</a>
              </div>
            </li>
            <li>
              <a href="https://github.com/hawkezhaven/hawkez-haven" target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 hover:text-[#b8922a] transition-colors">Website on GitHub</a>
            </li>
            <li>
              <p className="text-[0.6rem] tracking-widest uppercase flex items-center gap-2 text-[#f5f0e8]/50"><Mail size={12} /> Email</p>
              <a href="mailto:hawkezhaven@gmail.com" onClick={() => trackEvent("email_click", { location: "footer" })} className="mt-2 block hover:text-[#b8922a] transition-colors">hawkezhaven@gmail.com</a>
            </li>
            <li>
              <p className="text-[0.6rem] tracking-widest uppercase flex items-center gap-2 text-[#f5f0e8]/50"><Phone size={12} /> Phone</p>
              <a href="tel:+642040536441" onClick={() => trackEvent("phone_click", { location: "footer" })} className="mt-2 block hover:text-[#b8922a] transition-colors">020 4053 6441</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-[#f5f0e8]/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 flex flex-col md:flex-row items-center justify-between gap-3 text-xs text-[#f5f0e8]/50">
          <p>© 2021–2026 Hawkez Haven, Second Chances. Aotearoa, New Zealand.</p>
          <p>An independent equine rescue · Made with care.</p>
        </div>
      </div>
    </footer>
  );
}
