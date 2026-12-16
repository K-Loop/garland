import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  ChevronLeft,
  ChevronRight,
  MessageCircle,
  Sparkles,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { WhatsAppButton } from './WhatsAppButton';

export function GalleryLightbox({
  items,
  activeItem,
  onClose,
  onSelectItem,
}) {
  const touchStartX = useRef(null);

  const currentIndex = activeItem
    ? items.findIndex((i) => i.id === activeItem.id)
    : -1;

  const handlePrev = () => {
    if (!items.length || currentIndex < 0) return;
    const prevIdx = (currentIndex - 1 + items.length) % items.length;
    onSelectItem(items[prevIdx]);
  };

  const handleNext = () => {
    if (!items.length || currentIndex < 0) return;
    const nextIdx = (currentIndex + 1) % items.length;
    onSelectItem(items[nextIdx]);
  };

  useEffect(() => {
    if (!activeItem) return undefined;
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  });

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 45) {
      if (diff > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  return (
    <AnimatePresence>
      {activeItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#033B39]/90 backdrop-blur-sm p-3 sm:p-6"
          onClick={onClose}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
        >
          {/* Close button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close gallery viewer"
            className="fixed top-4 right-4 z-50 flex h-10 w-10 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-[#064E4A] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {/* Prev / Next Navigation */}
          {items.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous creation"
                className="fixed left-3 sm:left-6 top-1/2 -translate-y-1/2 z-50 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-[#064E4A] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next creation"
                className="fixed right-3 sm:right-6 top-1/2 -translate-y-1/2 z-50 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white hover:text-[#064E4A] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          {/* Lightbox Content Card */}
          <motion.div
            key={activeItem.id}
            initial={{ opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.22 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-[#FFF9EF] border border-[#C9AE70]/40 shadow-2xl"
          >
            <div className="relative bg-[#102624] flex items-center justify-center max-h-[65vh] overflow-hidden">
              <img
                src={activeItem.image}
                alt={activeItem.alt}
                className="max-h-[65vh] w-full object-contain"
              />
              <span className="absolute bottom-3 right-3 rounded-full bg-[#033B39]/80 px-3 py-1 text-[11px] font-medium text-white backdrop-blur-xs">
                {currentIndex + 1} / {items.length}
              </span>
            </div>

            <div className="p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[#E8EEE3] px-2.5 py-0.5 text-[11px] font-medium text-[#064E4A]">
                    <Sparkles className="h-3 w-3" />
                    {activeItem.sourceLabel}
                  </span>
                  {activeItem.isSampleShowcase && (
                    <span className="text-[11px] text-[#7A6844]">
                      Illustrative style inspiration • Custom made to order
                    </span>
                  )}
                </div>

                <h3 className="font-serif text-xl sm:text-2xl text-[#064E4A]">
                  {activeItem.title}
                </h3>
                <p className="mt-1 text-sm text-[#173B38]/80 max-w-2xl">
                  {activeItem.description}
                </p>
                {activeItem.attribution && (
                  <p className="mt-1 text-[11px] text-[#173B38]/55">
                    Photo credit: {activeItem.attribution}
                  </p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                <WhatsAppButton
                  message={`Hello UM Flowers Services! I would like to enquire about a custom design inspired by "${activeItem.title}".`}
                  variant="teal"
                  className="px-4 py-2 text-xs sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire Style</span>
                </WhatsAppButton>
                <Link
                  to="/contact"
                  onClick={onClose}
                  className="inline-flex items-center rounded-full border border-[#064E4A]/30 bg-white px-4 py-2 text-xs sm:text-sm font-medium text-[#064E4A] hover:bg-[#E8EEE3] transition-colors"
                >
                  Custom Order
                </Link>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
