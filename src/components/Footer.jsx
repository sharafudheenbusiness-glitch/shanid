import { FaBolt, FaPhoneAlt, FaEnvelope, FaWhatsapp } from "react-icons/fa";
import { siteConfig, navLinks } from "../data/site";
import { electricalServices, cctvServices } from "../data/services";

const footerServices = [
  ...electricalServices.slice(0, 4).map((s) => s.title),
  ...cctvServices.slice(0, 3).map((s) => s.title),
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-navy-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gold-400 flex items-center justify-center">
                <FaBolt className="text-navy-900" />
              </div>
              <span className="font-bold text-xl">{siteConfig.name}</span>
            </div>
            <p className="text-white/60 text-sm leading-relaxed mb-4">
              {siteConfig.title} — {siteConfig.tagline}. {siteConfig.yearsExperience} years
              experience in malls, complexes, and commercial electrical projects across Kerala.
            </p>
            <p className="text-white/40 text-xs mb-6">
              {siteConfig.employers.join(" · ")} · Permit {siteConfig.permitNumber}
            </p>
            <div className="flex gap-3">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-[#25D366] transition-colors"
                aria-label="WhatsApp"
              >
                <FaWhatsapp />
              </a>
              <a
                href={`mailto:${siteConfig.email}`}
                className="w-10 h-10 rounded-lg bg-white/10 flex items-center justify-center hover:bg-gold-400 hover:text-navy-900 transition-colors"
                aria-label="Email"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-bold text-gold-400 mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-gold-400 text-sm transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-gold-400 mb-4">Services</h4>
            <ul className="space-y-2">
              {footerServices.map((service) => (
                <li key={service}>
                  <span className="text-white/60 text-sm">{service}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-gold-400 mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={siteConfig.telUrl}
                  className="flex items-center gap-2 text-white/60 hover:text-gold-400 text-sm transition-colors"
                >
                  <FaPhoneAlt className="text-gold-400 shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex items-center gap-2 text-white/60 hover:text-gold-400 text-sm transition-colors break-all"
                >
                  <FaEnvelope className="text-gold-400 shrink-0" />
                  {siteConfig.email}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-white/40">
          <p>&copy; {year} {siteConfig.name}. All rights reserved.</p>
          <p>Electrical Wiring & CCTV Installation Specialist</p>
        </div>
      </div>
    </footer>
  );
}
