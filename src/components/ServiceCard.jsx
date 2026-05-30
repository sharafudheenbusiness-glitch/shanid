import { motion } from "framer-motion";

export default function ServiceCard({ title, description, icon: Icon, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="group bg-white rounded-2xl p-6 border border-slate-100 shadow-sm hover:shadow-xl hover:border-gold-400/30 transition-all duration-300"
    >
      <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center mb-4 group-hover:bg-gold-400 transition-colors duration-300">
        <Icon className="text-gold-400 text-xl group-hover:text-navy-900 transition-colors duration-300" />
      </div>
      <h3 className="text-lg font-bold text-navy-900 mb-2">{title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed">{description}</p>
    </motion.div>
  );
}
