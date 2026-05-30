import { motion } from "framer-motion";
import { FaBriefcase, FaBuilding } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import { experience } from "../data/resume";
import { siteConfig } from "../data/site";

export default function Experience() {
  return (
    <section id="experience" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Professional Experience"
          title="Commercial & Industrial Electrical Expertise"
          description="Hands-on career progression from electrical intern to certified technician on major commercial projects."
        />

        <div className="mb-10 flex flex-wrap justify-center gap-4">
          {siteConfig.employers.map((employer) => (
            <span
              key={employer}
              className="inline-flex items-center gap-2 bg-white border border-slate-200 rounded-full px-5 py-2.5 text-sm font-semibold text-navy-800 shadow-sm"
            >
              <FaBuilding className="text-gold-500 shrink-0" />
              {employer}
            </span>
          ))}
          <span className="inline-flex items-center gap-2 bg-navy-800 text-gold-400 rounded-full px-5 py-2.5 text-sm font-semibold">
            Permit No: {siteConfig.permitNumber}
          </span>
        </div>

        <div className="max-w-3xl mx-auto space-y-8">
          {experience.map((job, index) => (
            <motion.article
              key={job.id}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.45, delay: index * 0.1 }}
              className="relative bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center shrink-0">
                    <FaBriefcase className="text-gold-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-navy-900">{job.role}</h3>
                    <p className="text-slate-600 text-sm mt-0.5">{job.company}</p>
                  </div>
                </div>
                <span className="text-sm font-semibold text-gold-600 bg-gold-400/10 px-4 py-1.5 rounded-full w-fit">
                  {job.period}
                </span>
              </div>
              <ul className="space-y-2.5 pl-1">
                {job.points.map((point) => (
                  <li key={point} className="flex gap-3 text-slate-600 text-sm leading-relaxed">
                    <span className="text-gold-500 mt-1.5 shrink-0">●</span>
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
