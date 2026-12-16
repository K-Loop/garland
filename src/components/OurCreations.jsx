import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/gallery';
import { SERVICE_CATEGORIES } from '../data/services';
import { BotanicalDivider, BotanicalLeafSpray } from './BotanicalDecor';
import { GalleryCard } from './GalleryCard';
import { GalleryLightbox } from './GalleryLightbox';

export function OurCreations({ activeCategory = 'all', onResetCategory }) {
  const [lightboxItem, setLightboxItem] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'all') {
      return GALLERY_ITEMS.filter((item) => item.featuredOnHome).slice(0, 8);
    }
    return GALLERY_ITEMS.filter((item) =>
      item.categories.includes(activeCategory)
    ).slice(0, 8);
  }, [activeCategory]);

  const activeCategoryObj = SERVICE_CATEGORIES.find(
    (c) => c.id === activeCategory
  );

  return (
    <section
      id="creations"
      className="relative py-14 sm:py-16 lg:py-20 overflow-hidden"
    >
      {/* Subtle Side Botanical Line Art */}
      <BotanicalLeafSpray className="hidden lg:block absolute -left-10 bottom-10 h-52 w-40 opacity-50" />
      <BotanicalLeafSpray
        flip
        className="hidden lg:block absolute -right-10 top-6 h-56 w-44 opacity-55"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header with Lotus Ornament */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-8 sm:mb-10"
        >
          <BotanicalDivider className="mb-2.5" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#064E4A]">
            Our Creations
          </h2>
          <p className="mt-1.5 text-sm sm:text-base text-[#173B38]/80 font-normal">
            Elegant. Traditional. Beautiful.
          </p>

          {/* Compact Active Filter Chip (hidden on default 'all' state to match reference 100%) */}
          {activeCategoryObj && (
            <div className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#E8EEE3] border border-[#064E4A]/15 px-3.5 py-1 text-xs font-medium text-[#064E4A]">
              <span>Filtered by: {activeCategoryObj.label}</span>
              <button
                type="button"
                onClick={onResetCategory}
                aria-label="Clear category filter"
                className="rounded-full p-0.5 hover:bg-[#064E4A] hover:text-white transition-colors cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </motion.div>

        {/* 4 columns x 2 rows = 8 Image Cards */}
        <motion.div
          layout
          className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5"
        >
          {visibleItems.map((item, idx) => (
            <GalleryCard
              key={item.id}
              item={item}
              index={idx}
              onOpen={setLightboxItem}
            />
          ))}
        </motion.div>

        {/* View More Gallery CTA */}
        <div className="mt-9 sm:mt-10 flex justify-center">
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to={
                activeCategory === 'all'
                  ? '/gallery'
                  : `/gallery?category=${activeCategory}`
              }
              className="group inline-flex items-center gap-2 rounded-full bg-[#064E4A] px-7 py-3 text-sm font-medium text-white shadow-md hover:bg-[#033B39] transition-colors"
            >
              <span>View More Gallery</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Fullscreen Lightbox */}
      <GalleryLightbox
        items={visibleItems}
        activeItem={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onSelectItem={setLightboxItem}
      />
    </section>
  );
}
