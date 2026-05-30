import { useState } from "react";
import { motion } from "framer-motion";
import { FaExpand } from "react-icons/fa";
import SectionHeading from "../components/SectionHeading";
import GalleryLightbox from "../components/GalleryLightbox";
import { galleryItems } from "../data/gallery";

const filters = ["All", "Electrical", "CCTV"];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);

  const filtered =
    activeFilter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === activeFilter);

  const openLightbox = (index) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const currentItem = lightboxIndex !== null ? filtered[lightboxIndex] : null;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          label="Project Gallery"
          title="Recent Work & Installations"
          description="Browse samples of electrical wiring, CCTV setups, and maintenance projects."
        />

        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition-all cursor-pointer ${
                activeFilter === filter
                  ? "bg-navy-800 text-gold-400"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {filtered.map((item, index) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className={`group relative rounded-2xl overflow-hidden cursor-pointer ${
                index === 0 ? "sm:col-span-2 sm:row-span-2" : ""
              }`}
              onClick={() => openLightbox(index)}
            >
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className={`w-full object-cover transition-transform duration-500 group-hover:scale-110 ${
                  index === 0 ? "h-64 sm:h-full min-h-[280px]" : "h-52"
                }`}
              />
              <div className="absolute inset-0 bg-navy-900/0 group-hover:bg-navy-900/70 transition-all duration-300 flex flex-col items-center justify-center">
                <FaExpand className="text-white text-2xl opacity-0 group-hover:opacity-100 transition-opacity mb-2" />
                <h3 className="text-white font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.title}
                </h3>
                <span className="text-gold-400 text-sm opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.category}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <GalleryLightbox
        isOpen={lightboxIndex !== null}
        item={currentItem}
        onClose={closeLightbox}
        onPrev={() => setLightboxIndex((i) => (i > 0 ? i - 1 : i))}
        onNext={() =>
          setLightboxIndex((i) => (i < filtered.length - 1 ? i + 1 : i))
        }
        hasPrev={lightboxIndex > 0}
        hasNext={lightboxIndex < filtered.length - 1}
      />
    </section>
  );
}
