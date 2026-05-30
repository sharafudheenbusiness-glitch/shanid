import { motion } from "framer-motion";
import { FaProjectDiagram } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import { projects } from "../data/resume";

export default function Projects() {
  return (
    <section id="projects" className="py-20 lg:py-28 bg-navy-900 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-72 h-72 bg-gold-400/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Key Projects"
          title="Notable Commercial & Site Work"
          description="Selected projects showcasing end-to-end electrical execution, panel work, and safety compliance."
          light
        />

        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -4 }}
              className="bg-white/5 border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-gold-400/30 transition-all"
            >
              <div className="flex items-start gap-4 mb-5">
                <div className="w-12 h-12 rounded-xl bg-gold-400 flex items-center justify-center shrink-0">
                  <FaProjectDiagram className="text-navy-900 text-lg" />
                </div>
                <div>
                  <h3 className="text-white font-bold text-lg leading-snug">{project.title}</h3>
                  <p className="text-gold-400 text-sm font-medium mt-1">{project.period}</p>
                </div>
              </div>
              <ul className="space-y-2.5">
                {project.points.map((point) => (
                  <li key={point} className="flex gap-3 text-white/65 text-sm leading-relaxed">
                    <span className="text-gold-400 shrink-0">▸</span>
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
