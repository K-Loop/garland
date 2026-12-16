import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Send, ArrowRight } from 'lucide-react';
import { InstagramIcon } from './BrandIcons';
import { BUSINESS_CONFIG } from '../config/business';
import { BotanicalLeafSpray, FloatingPetals } from './BotanicalDecor';
import { HangingHeroGarlands } from './BotanicalWindLayer';

export function Hero() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  });

  // Subtle parallax depth on the hero mandapam garland image
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);

  const handleScrollToContact = (e) => {
    e.preventDefault();
    const el = document.getElementById('contact');
    if (el) {
      const y = el.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative overflow-hidden bg-transparent pt-22 sm:pt-24 lg:pt-26 pb-14 sm:pb-18 lg:pb-24"
    >
      {/* Left Edge Delicate Botanical Illustration */}
      <BotanicalLeafSpray className="absolute -left-8 top-32 h-56 w-44 opacity-55 hidden md:block z-0" />

      {/* Cinematic Hanging Swaying Garlands with Occasional Colour Shifts */}
      <HangingHeroGarlands />

      {/* Organic Floating Rose Petals */}
      <FloatingPetals />

      {/* Desktop Right-Side Sweeping Floral Showcase with Organic Curved Boundary & Gold Trim */}
      <div className="hidden lg:block absolute top-0 right-0 w-[54%] h-full pointer-events-none select-none z-0">
        <motion.div
          initial={{ opacity: 0, clipPath: 'inset(0 0 0 28%)', scale: 1.05 }}
          animate={{ opacity: 1, clipPath: 'inset(0 0 0 0%)', scale: 1 }}
          transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
          className="relative w-full h-full"
        >
          {/* SVG ClipPath creating the exact gentle sweeping S-curve from reference */}
          <svg width="0" height="0" className="absolute">
            <defs>
              <clipPath id="hero-organic-curve" clipPathUnits="objectBoundingBox">
                <path d="M 0.32 0 C 0.21 0.16, 0.05 0.24, 0.02 0.46 C 0.0 0.67, 0.05 0.86, 0.11 1 L 1 1 L 1 0 Z" />
              </clipPath>
            </defs>
          </svg>

          <div
            className="w-full h-full overflow-hidden"
            style={{ clipPath: 'url(#hero-organic-curve)' }}
          >
            <motion.img
              src="/images/hero/hero-mandapam.jpg"
              alt="Traditional South Indian wedding mandapam adorned with cascading white jasmine garland curtains and floral arches"
              style={{ y: imageY, scale: imageScale }}
              initial={{ scale: 1.12 }}
              animate={{ scale: 1.03 }}
              transition={{ duration: 1.6, ease: [0.22, 1, 0.36, 1] }}
              className="w-full h-full object-cover object-[50%_28%]"
            />
            {/* Warm sunlit ivory veil near top header edge for crisp readability */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#FFF9EF]/40 via-transparent to-[#033B39]/15" />
          </div>

          {/* Decorative Soft Gold & Ivory Curve Flourish tracing the organic boundary */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="absolute inset-0 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <path
              d="M 32 0 C 21 16, 5 24, 2 46 C 0 67, 5 86, 11 100"
              fill="none"
              stroke="#FFF9EF"
              strokeWidth="5"
              vectorEffect="non-scaling-stroke"
            />
            <path
              d="M 30.8 0 C 19.8 16, 4.1 24, 1.1 46 C -0.8 67, 4.1 86, 10 100"
              fill="none"
              stroke="#C9AE70"
              strokeWidth="1.6"
              strokeOpacity="0.88"
              vectorEffect="non-scaling-stroke"
            />
          </svg>
        </motion.div>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-4 sm:pt-8 lg:pt-12 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-10">
          {/* Left Text Column */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: {
                transition: { staggerChildren: 0.14, delayChildren: 0.15 },
              },
            }}
            className="lg:col-span-6 max-w-xl"
          >
            {/* Uppercase Eyebrow + Gold Hairline */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="flex items-center gap-3 mb-4"
            >
              <span className="text-xs sm:text-[13px] font-medium uppercase tracking-[0.2em] text-[#7A6844]">
                BLOOM WITH UM FLOWERS 🌷
              </span>
              <span className="h-[1px] w-12 sm:w-16 bg-[#C9AE70]" />
            </motion.div>

            {/* Primary Headline */}
            <motion.h1
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="font-serif text-[2.1rem] sm:text-4xl lg:text-[2.65rem] xl:text-[2.9rem] font-semibold text-[#064E4A] leading-[1.15] tracking-tight"
            >
              {BUSINESS_CONFIG.headline}
            </motion.h1>

            {/* Supporting Headline */}
            <motion.p
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: { duration: 0.6, y: 0 },
              }}
              className="mt-3 font-serif text-lg sm:text-[1.4rem] text-[#173B38] font-normal"
            >
              {BUSINESS_CONFIG.supportingMessage}
            </motion.p>

            {/* CTA Row: DM for Orders + Founder Handle */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 16 },
                visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
              }}
              className="mt-7 flex flex-wrap items-center gap-4 sm:gap-6"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <a
                  href="/#contact"
                  onClick={handleScrollToContact}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-[#064E4A] px-6 py-3 text-sm font-medium text-white shadow-md hover:bg-[#033B39] transition-colors"
                >
                  <Send className="h-4 w-4 -rotate-6 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  <span>DM for Orders</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </a>
              </motion.div>

              <a
                href={BUSINESS_CONFIG.founderUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#173B38] hover:text-[#064E4A] transition-colors group"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#173B38]/25 bg-white/70 text-[#064E4A] group-hover:border-[#064E4A] group-hover:bg-[#E8EEE3] transition-colors">
                  <InstagramIcon className="h-4 w-4" />
                </span>
                <span className="font-medium">
                  Founder :{' '}
                  <span className="underline decoration-[#C9AE70]/70 underline-offset-4">
                    {BUSINESS_CONFIG.founderHandle}
                  </span>
                </span>
              </a>
            </motion.div>
          </motion.div>

          {/* Mobile / Tablet Hero Image Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden relative rounded-3xl overflow-hidden border-2 border-[#C9AE70]/45 shadow-lg aspect-[16/10]"
          >
            <img
              src="/images/hero/hero-mandapam.jpg"
              alt="Traditional South Indian wedding mandapam with cascading jasmine flower garlands"
              className="w-full h-full object-cover object-[50%_28%]"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
