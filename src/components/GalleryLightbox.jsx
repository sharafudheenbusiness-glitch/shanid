import { motion, AnimatePresence } from "framer-motion";
import { FaTimes, FaChevronLeft, FaChevronRight } from "react-icons/fa";

export default function GalleryLightbox({
  isOpen,
  item,
  onClose,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
}) {
  return (
    <AnimatePresence>
      {isOpen && item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-navy-950/95 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={onClose}
              className="absolute -top-12 right-0 text-white/80 hover:text-white p-2 cursor-pointer"
              aria-label="Close lightbox"
            >
              <FaTimes size={24} />
            </button>

            {hasPrev && (
              <button
                onClick={onPrev}
                className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 sm:-translate-x-14 w-10 h-10 rounded-full bg-white/10 text-white hover:bg-gold-400 hover:text-navy-900 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous image"
              >
                <FaChevronLeft />
              </button>
            )}

            {hasNext && (
              <button
                onClick={onNext}
                className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 sm:translate-x-14 w-10 h-10 rounded-full bg-white/10 text-white hover:bg-gold-400 hover:text-navy-900 flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next image"
              >
                <FaChevronRight />
              </button>
            )}

            <img
              src={item.image}
              alt={item.alt}
              className="w-full max-h-[75vh] object-contain rounded-2xl"
            />
            <div className="mt-4 text-center">
              <h3 className="text-white text-xl font-bold">{item.title}</h3>
              <p className="text-gold-400 text-sm mt-1">{item.category}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
