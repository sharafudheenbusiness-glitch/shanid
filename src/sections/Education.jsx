import { motion } from "framer-motion";
import { FaGraduationCap, FaCertificate, FaLanguage } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import { education, certifications, languages } from "../data/resume";

export default function Education() {
  return (
    <section id="education" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Education & Credentials"
          title="Qualified & Certified Professional"
          description="Formal education in electrical engineering with industry-recognized certifications."
        />

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Education */}
          <div className="lg:col-span-2 space-y-5">
            <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900 mb-2">
              <FaGraduationCap className="text-gold-500" />
              Education
            </h3>
            {education.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                className="bg-slate-50 rounded-2xl p-6 border border-slate-100"
              >
                <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                  <h4 className="font-bold text-navy-900">{item.degree}</h4>
                  <span className="text-sm font-semibold text-gold-600 whitespace-nowrap">
                    {item.period}
                  </span>
                </div>
                <p className="text-navy-700 font-medium text-sm">{item.institution}</p>
                <p className="text-slate-500 text-sm mt-2 leading-relaxed">{item.note}</p>
              </motion.div>
            ))}
          </div>

          {/* Certifications & Languages */}
          <div className="space-y-8">
            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900 mb-4">
                <FaCertificate className="text-gold-500" />
                Certifications
              </h3>
              <div className="space-y-3">
                {certifications.map((cert) => (
                  <div
                    key={cert.short}
                    className="bg-navy-800 text-white rounded-2xl p-5 border border-gold-400/20"
                  >
                    <p className="text-gold-400 font-bold text-sm mb-1">{cert.short}</p>
                    <p className="text-white/80 text-sm leading-relaxed">{cert.name}</p>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-lg font-bold text-navy-900 mb-4">
                <FaLanguage className="text-gold-500" />
                Languages
              </h3>
              <div className="flex flex-wrap gap-2">
                {languages.map((lang) => (
                  <span
                    key={lang}
                    className="bg-gold-400/15 text-navy-800 font-semibold text-sm px-4 py-2 rounded-full"
                  >
                    {lang}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
