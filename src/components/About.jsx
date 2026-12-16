import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight, X, Sparkles } from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { Link } from 'react-router-dom';
import { BUSINESS_CONFIG } from '../config/business';
import { BotanicalLotusWatermark, BotanicalLeafSpray } from './BotanicalDecor';

const ABOUT_POINTS = [
  'Custom Floral Designs',
  'Fresh & Premium Quality',
  'Affordable Pricing',
];

export function About() {
  const [storyOpen, setStoryOpen] = useState(false);

  return (
    <section
      id="about"
      className="relative py-14 sm:py-18 lg:py-20 overflow-hidden"
    >
      {/* Translucent Gold Lotus & Leaf Watermark behind right edge */}
      <BotanicalLotusWatermark className="hidden md:block absolute right-8 bottom-4 h-44 w-64 opacity-70" />
      <BotanicalLeafSpray
        flip
        className="hidden lg:block absolute -right-6 bottom-6 h-52 w-40 opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-12">
          {/* Left Side: Workshop / Garland Craft Photograph with Organic Curved Mask */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-3xl rounded-tl-[3.75rem] rounded-br-[3.75rem] border-2 border-white shadow-[0_18px_40px_-18px_rgba(23,59,56,0.28)] aspect-[16/10] bg-[#F8F1E5]">
              <img
                src="/images/about/ref-about-garlands.jpg"
                alt="Traditional hand-crafted South Indian flower garlands hanging beside a glowing brass oil lamp"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-[#C9AE70]/30 rounded-3xl rounded-tl-[3.75rem] rounded-br-[3.75rem]" />
            </div>
          </motion.div>

          {/* Right Side: About Narrative & Check Points */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <h2 className="font-serif text-3xl sm:text-[2.2rem] font-semibold text-[#064E4A] leading-tight">
              About UM Flowers
            </h2>

            <p className="mt-4 text-sm sm:text-[15px] text-[#173B38]/85 leading-relaxed">
              At UM Flowers, we bring the beauty of fresh flowers to your special
              moments. From traditional garlands to modern floral decorations,
              we craft each piece with love, care and creativity.
            </p>

            <ul className="mt-5 space-y-2.5">
              {ABOUT_POINTS.map((point) => (
                <li key={point} className="flex items-center gap-3">
                  <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#064E4A] text-white">
                    <Check className="h-3 w-3" strokeWidth={2.5} />
                  </span>
                  <span className="text-sm font-medium text-[#173B38]">
                    {point}
                  </span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center gap-4">
              <motion.button
                type="button"
                onClick={() => setStoryOpen(true)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="group inline-flex items-center gap-2 rounded-full bg-[#064E4A] px-6 py-2.5 text-sm font-medium text-white shadow-md hover:bg-[#033B39] transition-colors cursor-pointer"
              >
                <span>Know More</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Craftsmanship & Brand Story Modal */}
      <AnimatePresence>
        {storyOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#033B39]/65 backdrop-blur-xs p-4"
            onClick={() => setStoryOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-xl rounded-2xl bg-[#FFF9EF] border border-[#C9AE70]/45 p-6 sm:p-8 shadow-2xl text-[#173B38]"
              role="dialog"
              aria-modal="true"
              aria-labelledby="about-story-title"
            >
              <button
                type="button"
                onClick={() => setStoryOpen(false)}
                aria-label="Close about story modal"
                className="absolute top-4 right-4 rounded-full p-1.5 text-[#173B38]/70 hover:bg-[#E8EEE3] hover:text-[#064E4A] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#E8EEE3] px-3 py-1 text-xs font-medium text-[#064E4A]">
                <Sparkles className="h-3.5 w-3.5" />
                {BUSINESS_CONFIG.craftMessage}
              </span>

              <h3
                id="about-story-title"
                className="mt-3 font-serif text-2xl sm:text-3xl text-[#064E4A]"
              >
                {BUSINESS_CONFIG.brandName}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#173B38]/85">
                Founded by{' '}
                <a
                  href={BUSINESS_CONFIG.founderUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#064E4A] underline decoration-[#C9AE70]"
                >
                  {BUSINESS_CONFIG.founderHandle}
                </a>
                , UM Flowers Services specialises in personalised South Indian
                wedding garlands, auspicious temple &amp; pooja flowers, and
                handcrafted floral stage decorations.
              </p>

              <p className="mt-3 text-sm leading-relaxed text-[#173B38]/85">
                Whether you need matched red rose and malli jasmine muhurtham
                pairs, daily devotional blooms, or custom colour themes tailored
                to your outfit, every piece is hand-strung fresh to order.
              </p>

              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3 rounded-xl bg-[#F8F1E5] border border-[#C9AE70]/30 p-4 text-xs">
                <div>
                  <p className="font-semibold text-[#064E4A]">
                    What We Craft
                  </p>
                  <p className="mt-1 text-[#173B38]/80">
                    Wedding Garlands, Pooja Flowers, Stage &amp; Temple Decor,
                    Custom Orders
                  </p>
                </div>
                <div>
                  <p className="font-semibold text-[#064E4A]">
                    Connect on Instagram
                  </p>
                  <p className="mt-1 text-[#173B38]/80">
                    Business: {BUSINESS_CONFIG.instagramHandle}
                    <br />
                    Founder: {BUSINESS_CONFIG.founderHandle}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/contact"
                  onClick={() => setStoryOpen(false)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#064E4A] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#033B39] transition-colors"
                >
                  <span>Request Custom Garland</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#064E4A]/30 bg-white px-5 py-2.5 text-sm font-medium text-[#064E4A] hover:bg-[#E8EEE3] transition-colors"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>{BUSINESS_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
