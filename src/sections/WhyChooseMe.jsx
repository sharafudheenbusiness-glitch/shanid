import { motion } from "framer-motion";
import {
  FaAward,
  FaWallet,
  FaShieldAlt,
  FaClock,
  FaHardHat,
  FaHeart,
} from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import { whyChoose } from "../data/site";

const iconMap = {
  award: FaAward,
  wallet: FaWallet,
  shield: FaShieldAlt,
  clock: FaClock,
  safety: FaHardHat,
  heart: FaHeart,
};

export default function WhyChooseMe() {
  return (
    <section className="py-20 lg:py-28 bg-navy-900 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-96 h-96 bg-gold-400/5 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Why Choose Me"
          title="Built on Trust & Quality"
          description="Every project is handled with professionalism, transparency, and a commitment to excellence."
          light
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {whyChoose.map((item, index) => {
            const Icon = iconMap[item.icon];
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 sm:p-8 hover:border-gold-400/30 transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-2xl bg-gold-400 flex items-center justify-center mb-5">
                  <Icon className="text-navy-900 text-2xl" />
                </div>
                <h3 className="text-white font-bold text-lg mb-2">{item.title}</h3>
                <p className="text-white/60 text-sm leading-relaxed">{item.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
