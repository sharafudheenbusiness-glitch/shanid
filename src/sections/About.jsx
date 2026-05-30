import { motion } from "framer-motion";
import { FaUserTie, FaCertificate, FaHandshake } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import profileImage from "../assets/shanid-profile.png";
import { professionalSummary } from "../data/resume";
import { siteConfig, aboutStats } from "../data/site";

const features = [
  {
    icon: FaUserTie,
    title: "4+ Years On-Site",
    text: "Malls, commercial complexes, medical centres, and building electrical projects.",
  },
  {
    icon: FaCertificate,
    title: "KSEB & STED Certified",
    text: "Kerala State Electricity Board and STED certified electrical technician.",
  },
  {
    icon: FaHandshake,
    title: "Full-Service Expert",
    text: "Wiring, panels, lighting, CCTV, fault diagnosis, and basic networking.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="About Me"
          title={`${siteConfig.title} · ${siteConfig.name}`}
          description={professionalSummary}
        />

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md mx-auto lg:mx-0"
          >
            <div className="relative">
              <div className="rounded-3xl overflow-hidden shadow-2xl ring-1 ring-slate-200 bg-white">
                <img
                  src={profileImage}
                  alt="Shanid NP - Electrical Technician"
                  className="w-full aspect-[3/4] object-cover object-[center_18%]"
                />
              </div>

              <div className="absolute bottom-0 left-0 right-0 flex justify-center translate-y-1/2 px-4">
                <div className="flex items-center gap-4 bg-navy-800 text-white rounded-2xl px-6 py-4 shadow-xl border border-gold-400/20 w-full max-w-[300px]">
                  <p className="text-gold-400 font-extrabold text-3xl leading-none shrink-0">
                    {siteConfig.yearsExperience}
                  </p>
                  <p className="text-white/85 text-sm leading-snug">
                    Years of professional electrical experience
                  </p>
                </div>
              </div>
            </div>
            <div className="h-14" aria-hidden="true" />

            <p className="text-center lg:text-left text-sm text-slate-500 mt-2">
              Permit No: <span className="font-semibold text-navy-800">{siteConfig.permitNumber}</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-slate-50 rounded-2xl p-5 border border-slate-100 mb-8">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                Currently Associated With
              </p>
              <ul className="space-y-2">
                {siteConfig.employers.map((employer) => (
                  <li key={employer} className="text-navy-900 font-semibold text-sm">
                    • {employer}
                  </li>
                ))}
              </ul>
            </div>

            <div className="grid sm:grid-cols-3 gap-4 mb-10">
              {features.map((f) => (
                <div
                  key={f.title}
                  className="bg-slate-50 rounded-2xl p-4 border border-slate-100"
                >
                  <f.icon className="text-gold-500 text-xl mb-2" />
                  <h4 className="font-bold text-navy-900 text-sm mb-1">{f.title}</h4>
                  <p className="text-slate-500 text-xs leading-relaxed">{f.text}</p>
                </div>
              ))}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {aboutStats.map((stat) => (
                <div
                  key={stat.label}
                  className="text-center bg-navy-900 rounded-2xl py-5 px-3"
                >
                  <p className="text-gold-400 font-extrabold text-2xl">{stat.value}</p>
                  <p className="text-white/60 text-xs mt-1">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
