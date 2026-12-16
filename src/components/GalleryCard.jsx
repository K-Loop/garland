import { motion } from 'motion/react';
import { Expand } from 'lucide-react';

export function GalleryCard({ item, index = 0, onOpen }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.05, 0.3) }}
      className="group relative aspect-[4/3] overflow-hidden rounded-xl bg-white border border-[#C9AE70]/25 shadow-sm hover:shadow-md transition-shadow"
    >
      <button
        type="button"
        onClick={() => onOpen(item)}
        aria-label={`View ${item.title} in full screen`}
        className="relative block h-full w-full text-left cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#064E4A]"
      >
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          className={`h-full w-full object-cover ${
            item.objectPosition || 'object-center'
          } transition-transform duration-500 ease-out group-hover:scale-105`}
        />

        {/* Subtle Hover Reveal Overlay (completely clean at rest matching reference) */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#033B39]/80 via-[#033B39]/15 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100 flex flex-col justify-end p-3.5">
          <div className="flex items-end justify-between gap-2">
            <div>
              <span className="inline-block text-[10px] uppercase tracking-wider text-[#F8F1E5]/90 mb-0.5">
                {item.sourceLabel}
              </span>
              <h3 className="font-serif text-sm font-medium text-white leading-snug line-clamp-2">
                {item.title}
              </h3>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/90 text-[#064E4A] shadow-xs">
              <Expand className="h-3.5 w-3.5" />
            </span>
          </div>
        </div>
      </button>
    </motion.article>
  );
}
