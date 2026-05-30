import { motion } from "framer-motion";
import { FaPhoneAlt, FaWhatsapp, FaShieldAlt, FaCheckCircle } from "react-icons/fa";
import Button from "../components/Button";
import { siteConfig } from "../data/site";
import { useScrollTo } from "../hooks/useScrollTo";
import { certifications } from "../data/resume";

const highlights = [
  `${siteConfig.yearsExperience} Years Professional Experience`,
  "KSEB & STED Certified Technician",
  "Malls, Complexes & Commercial Projects",
  "CCTV, Panels, Wiring & Networking",
];

export default function Hero() {
  const scrollTo = useScrollTo();

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center bg-navy-900 overflow-hidden"
    >
      {/* Background pattern */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-navy-900 via-navy-800 to-navy-950" />
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, #fbbf24 1px, transparent 0)`,
            backgroundSize: "40px 40px",
          }}
        />
        <div className="absolute top-1/4 -right-32 w-96 h-96 bg-gold-400/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-32 w-80 h-80 bg-navy-600/30 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-28 pb-20 lg:pt-32 lg:pb-28 w-full">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/10 rounded-full px-4 py-2 mb-6"
            >
              <FaShieldAlt className="text-gold-400 text-sm" />
              <span className="text-white/90 text-sm font-medium">
                {siteConfig.title} · Kerala, India
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold text-white leading-tight mb-4">
              {siteConfig.name}
            </h1>

            <p className="text-xl sm:text-2xl text-gold-400 font-semibold mb-6">
              {siteConfig.tagline}
            </p>

            <p className="text-white/70 text-base sm:text-lg leading-relaxed mb-6 max-w-xl">
              Over {siteConfig.yearsExperience} years of hands-on experience in installation,
              maintenance, and troubleshooting for malls, commercial complexes, and buildings —
              including wiring, panels, lighting, CCTV, and basic networking.
            </p>

            <div className="flex flex-wrap gap-2 mb-8">
              {certifications.map((cert) => (
                <span
                  key={cert.short}
                  className="text-xs font-semibold bg-gold-400/15 text-gold-400 border border-gold-400/30 px-3 py-1.5 rounded-full"
                >
                  {cert.short}
                </span>
              ))}
              <span className="text-xs font-semibold bg-white/10 text-white/80 border border-white/20 px-3 py-1.5 rounded-full">
                Permit: {siteConfig.permitNumber}
              </span>
            </div>

            <div className="flex flex-col sm:flex-row flex-wrap gap-4 mb-10">
              <Button href={siteConfig.telUrl} variant="primary">
                <FaPhoneAlt />
                Call Now
              </Button>
              <Button href={siteConfig.whatsappUrl} variant="whatsapp" external>
                <FaWhatsapp size={20} />
                WhatsApp Now
              </Button>
              <Button
                variant="secondary"
                onClick={() => scrollTo("#contact")}
              >
                Request a Free Quote
              </Button>
            </div>

            <ul className="space-y-3">
              {highlights.map((item, i) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="flex items-center gap-3 text-white/80"
                >
                  <FaCheckCircle className="text-gold-400 shrink-0" />
                  <span className="text-sm sm:text-base">{item}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          {/* Visual card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative rounded-3xl overflow-hidden shadow-2xl shadow-navy-950/50 border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1621905251189-08b45d6a269e?w=800&q=80"
                alt="Professional electrical wiring work"
                className="w-full h-[480px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-transparent to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-gold-400 text-sm font-semibold">{siteConfig.yearsExperience} Years</p>
                      <p className="text-white font-bold text-lg">Field Experience</p>
                    </div>
                    <div className="text-right">
                      <p className="text-white/60 text-sm">Permit No</p>
                      <p className="text-gold-400 font-bold text-lg">{siteConfig.permitNumber}</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ repeat: Infinity, duration: 3 }}
              className="absolute -top-4 -left-4 bg-gold-400 text-navy-900 px-5 py-3 rounded-2xl font-bold shadow-lg"
            >
              24/7 Support
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Wave divider */}
      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 80" fill="none" className="w-full">
          <path
            d="M0 40C240 80 480 0 720 40C960 80 1200 0 1440 40V80H0V40Z"
            fill="#ffffff"
          />
        </svg>
      </div>
    </section>
  );
}
