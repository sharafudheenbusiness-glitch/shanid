import { motion } from "framer-motion";
import { FaStar, FaQuoteLeft } from "react-icons/fa";

export default function ReviewCard({ name, location, rating, text, service, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="bg-white rounded-2xl p-6 sm:p-8 border border-slate-100 shadow-sm hover:shadow-lg transition-shadow duration-300 flex flex-col h-full"
    >
      <FaQuoteLeft className="text-gold-400/40 text-2xl mb-4" />
      <div className="flex gap-1 mb-4">
        {Array.from({ length: rating }).map((_, i) => (
          <FaStar key={i} className="text-gold-400 text-sm" />
        ))}
      </div>
      <p className="text-slate-600 leading-relaxed flex-grow mb-6">&ldquo;{text}&rdquo;</p>
      <div className="border-t border-slate-100 pt-4">
        <p className="font-bold text-navy-900">{name}</p>
        <p className="text-sm text-slate-500">{location}</p>
        <span className="inline-block mt-2 text-xs font-medium text-gold-600 bg-gold-400/10 px-3 py-1 rounded-full">
          {service}
        </span>
      </div>
    </motion.div>
  );
}
