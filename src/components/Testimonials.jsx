import { motion } from 'motion/react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import { TESTIMONIALS } from '../data/testimonials';
import { BotanicalDivider } from './BotanicalDecor';

export function Testimonials() {
  return (
    <section
      aria-label="Customer Testimonials"
      className="relative py-12 sm:py-16 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="text-center mb-8 sm:mb-10"
        >
          <BotanicalDivider className="mb-2.5" />
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#064E4A]">
            What Our Customers Say
          </h2>
          <p className="mt-1.5 text-xs text-[#173B38]/65">
            Sample placeholder testimonials — illustrative layout awaiting verified customer reviews
          </p>
        </motion.div>

        <Swiper
          modules={[Pagination, Autoplay]}
          spaceBetween={20}
          slidesPerView={1}
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            1024: { slidesPerView: 3 },
          }}
          className="um-testimonials-swiper pb-2"
        >
          {TESTIMONIALS.map((item) => (
            <SwiperSlide key={item.id} className="h-auto pt-3">
              <div className="card-ivory relative h-full rounded-2xl p-5 sm:p-6 flex items-start gap-4">
                {/* Overhanging Bold Teal Opening Quote Mark */}
                <span
                  aria-hidden="true"
                  className="absolute -top-3.5 left-4 font-serif text-5xl leading-none text-[#064E4A] select-none"
                >
                  &ldquo;
                </span>

                {/* Circular Monogram Avatar (transparently labeled sample placeholder) */}
                <div className="mt-2 flex h-13 w-13 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#E8EEE3] to-[#F8F1E5] border border-[#C9AE70]/50 font-serif text-base font-semibold text-[#064E4A] shadow-xs">
                  {item.initials}
                </div>

                <div className="min-w-0 flex-1 pt-1">
                  <p className="text-[13.5px] leading-relaxed text-[#173B38]/90">
                    {item.quote}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#064E4A]">
                      — {item.name}
                    </p>
                    {item.isSamplePlaceholder && (
                      <span className="rounded-full bg-[#E8EEE3]/80 px-2 py-0.5 text-[10px] font-medium text-[#064E4A]/80">
                        Sample Placeholder
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}
