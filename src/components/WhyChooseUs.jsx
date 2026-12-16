import { motion } from 'motion/react';
import { Leaf, Gem, Truck, Heart } from 'lucide-react';
import { WHY_CHOOSE_FEATURES } from '../data/services';
import { BotanicalLeafSpray } from './BotanicalDecor';

const ICON_MAP = {
  Leaf,
  Gem,
  Truck,
  Heart,
};

export function WhyChooseUs() {
  return (
    <section
      id="why-choose"
      aria-label="Why Choose UM Flowers"
      className="relative py-6 sm:py-10 overflow-hidden"
    >
      {/* Subtle Outer Botanical Leaves */}
      <BotanicalLeafSpray className="hidden xl:block absolute -left-8 top-4 h-44 w-36 opacity-50" />
      <BotanicalLeafSpray
        flip
        className="hidden xl:block absolute -right-8 bottom-0 h-44 w-36 opacity-50"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="sage-panel rounded-2xl px-6 py-8 sm:px-10 sm:py-9"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-8 lg:gap-6">
            {/* Left Heading Block */}
            <div className="lg:col-span-4 text-center lg:text-left">
              <p className="text-[11px] font-medium uppercase tracking-[0.16em] text-[#7A6844]">
                WHY CHOOSE UM FLOWERS?
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-[1.8rem] font-semibold text-[#064E4A] leading-tight">
                Fresh Flowers.
                <br />
                Lasting Memories.
              </h2>
            </div>

            {/* Right 4 Feature Columns */}
            <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-y-6 sm:gap-y-0 sm:divide-x sm:divide-[#C9AE70]/35">
              {WHY_CHOOSE_FEATURES.map((feature, idx) => {
                const Icon = ICON_MAP[feature.icon] || Leaf;
                return (
                  <motion.div
                    key={feature.id}
                    initial={{ opacity: 0, y: 14 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: idx * 0.08 }}
                    className="group flex flex-col items-center text-center px-3 sm:px-4"
                    title={feature.description}
                  >
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-white/85 border border-[#064E4A]/15 text-[#064E4A] shadow-xs transition-all duration-300 group-hover:-translate-y-0.5 group-hover:bg-[#064E4A] group-hover:text-white">
                      <Icon className="h-5 w-5" strokeWidth={1.65} />
                    </span>
                    <p className="mt-3 text-xs sm:text-[13px] font-medium text-[#173B38] leading-snug">
                      {feature.title}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
