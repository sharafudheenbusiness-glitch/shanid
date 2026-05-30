import { motion } from "framer-motion";
import { FaTools } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import { technicalSkills } from "../data/resume";

export default function Skills() {
  return (
    <section className="py-16 lg:py-20 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Technical Skills"
          title="Core Competencies"
          description="Specialized skills developed across commercial malls, complexes, medical centres, and building projects."
        />

        <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
          {technicalSkills.map((skill, index) => (
            <motion.span
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
              className="inline-flex items-center gap-2 bg-slate-50 hover:bg-navy-800 hover:text-white border border-slate-200 hover:border-navy-800 text-navy-900 text-sm font-medium px-4 py-2.5 rounded-xl transition-colors duration-300"
            >
              <FaTools className="text-gold-500 shrink-0 text-xs" />
              {skill}
            </motion.span>
          ))}
        </div>
      </div>
    </section>
  );
}
