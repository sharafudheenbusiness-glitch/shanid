import { motion } from "framer-motion";
import { FaMapMarkerAlt } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import { serviceAreas } from "../data/site";

export default function ServiceAreas() {
  return (
    <section className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Service Areas"
          title="Serving Kerala & Nearby Regions"
          description="Available for on-site service across the following locations and surrounding areas."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
          {serviceAreas.map((area, index) => (
            <motion.div
              key={area}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.06 }}
              whileHover={{ scale: 1.03 }}
              className="flex items-center gap-4 bg-white rounded-2xl px-6 py-5 border border-slate-100 shadow-sm hover:shadow-md hover:border-gold-400/30 transition-all"
            >
              <div className="w-12 h-12 rounded-xl bg-navy-800 flex items-center justify-center shrink-0">
                <FaMapMarkerAlt className="text-gold-400" />
              </div>
              <span className="font-semibold text-navy-900 text-lg">{area}</span>
            </motion.div>
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-center text-slate-500 mt-10 text-sm"
        >
          Not sure if we cover your area?{" "}
          <a href="#contact" className="text-gold-600 font-semibold hover:underline">
            Contact us
          </a>{" "}
          to check availability.
        </motion.p>
      </div>
    </section>
  );
}
