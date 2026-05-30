import { motion } from "framer-motion";
import SectionHeading from "../components/SectionHeading";
import ServiceCard from "../components/ServiceCard";
import { serviceCategories } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Services"
          title="Complete Electrical & CCTV Solutions"
          description="Professional installation and maintenance services for homes, offices, and commercial spaces."
        />

        {serviceCategories.map((category, catIndex) => (
          <div key={category.id} className={catIndex > 0 ? "mt-16" : ""}>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 mb-8"
            >
              <div className="w-10 h-10 rounded-xl bg-navy-800 flex items-center justify-center">
                <category.icon className="text-gold-400" />
              </div>
              <h3 className="text-2xl font-bold text-navy-900">{category.label}</h3>
            </motion.div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {category.services.map((service, index) => (
                <ServiceCard
                  key={service.title}
                  title={service.title}
                  description={service.description}
                  icon={service.icon}
                  index={index}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
