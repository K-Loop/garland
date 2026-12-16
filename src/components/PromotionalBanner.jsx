import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { WhatsAppIcon } from './BrandIcons';
import { WhatsAppButton } from './WhatsAppButton';
import { BotanicalLeafSpray } from './BotanicalDecor';

export function PromotionalBanner() {
  return (
    <section
      aria-label="WhatsApp Custom Order Promotion"
      className="relative py-6 sm:py-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="promo-teal-banner relative overflow-hidden rounded-2xl px-6 py-8 sm:px-10 sm:py-9 lg:px-14"
        >
          {/* Left Gold Botanical Flourish */}
          <BotanicalLeafSpray className="absolute -left-6 -bottom-6 h-44 w-36 opacity-45" />

          {/* Subtle Radial Warm Glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/3 h-56 w-56 rounded-full bg-[#C9AE70]/12 blur-3xl"
          />

          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Heading & Copy */}
            <div className="text-center lg:text-left lg:pl-10">
              <h2 className="font-display italic font-semibold text-2xl sm:text-3xl lg:text-[2.15rem] text-white leading-snug tracking-wide">
                Let&apos;s Make Your Special Moment Bloom
              </h2>
              <p className="mt-1.5 text-sm text-white/85">
                Contact us for custom orders and special arrangements.
              </p>
            </div>

            {/* Right CTA + Decorative Fresh Floral Accent */}
            <div className="flex items-center gap-4 shrink-0">
              <WhatsAppButton
                variant="white"
                className="group px-6 py-3 text-sm font-semibold"
              >
                <WhatsAppIcon className="h-4 w-4 text-[#064E4A]" />
                <span>Chat on WhatsApp</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </WhatsAppButton>

              {/* Fresh Floral Cluster Accent on Right Edge matching Reference */}
              <div className="hidden sm:block relative h-20 w-20 lg:h-24 lg:w-24 -mr-2 lg:-mr-6 shrink-0 rounded-full overflow-hidden border-2 border-[#C9AE70]/55 shadow-lg">
                <img
                  src="/images/decorations/roses-bouquet.jpg"
                  alt="Fresh ivory and blush garden roses accent"
                  className="h-full w-full object-cover"
                />
                <div className="absolute inset-0 ring-1 ring-inset ring-white/25 rounded-full" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
