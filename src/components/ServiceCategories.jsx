import { motion } from 'motion/react';
import { Flower2, Gift } from 'lucide-react';
import { SERVICE_CATEGORIES } from '../data/services';

function ServiceIcon({ iconName, active }) {
  const stroke = active ? '#FFFFFF' : '#064E4A';

  switch (iconName) {
    case 'FlowerLotus':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 4C10.4 7.5 10 11 12 15C14 11 13.6 7.5 12 4Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 15C8.5 13.2 6.5 10.2 6.5 7C9 8.2 11 11.2 12 15Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 15C15.5 13.2 17.5 10.2 17.5 7C15 8.2 13 11.2 12 15Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 15C7.5 15.5 4.2 13.8 3.2 11C6.2 11.2 9.2 12.6 12 15Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M12 15C16.5 15.5 19.8 13.8 20.8 11C17.8 11.2 14.8 12.6 12 15Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M6 18.2C9.5 17.6 14.5 17.6 18 18.2"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      );
    case 'Flower2':
      return <Flower2 className="h-5 w-5" strokeWidth={1.6} />;
    case 'WeddingRings':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="9.2" cy="14" r="4.6" stroke={stroke} strokeWidth="1.5" />
          <circle cx="14.8" cy="14" r="4.6" stroke={stroke} strokeWidth="1.5" />
          <path
            d="M12 6.2L13.5 8.2L12 9.6L10.5 8.2L12 6.2Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'MandapArch':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M5 19V7.5M19 19V7.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path d="M3.5 7.5H20.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
          <path
            d="M5 7.5C7 10.2 9.5 10.5 12 8C14.5 10.5 17 10.2 19 7.5"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M8.5 19V13.5C8.5 11.8 10 10.5 12 10.5C14 10.5 15.5 11.8 15.5 13.5V19"
            stroke={stroke}
            strokeWidth="1.4"
          />
          <path d="M3.5 19H20.5" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    case 'PoojaLotus':
      return (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 5.2C10.5 8 10.2 10.8 12 14C13.8 10.8 13.5 8 12 5.2Z"
            stroke={stroke}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M12 14C8.8 12.6 7.2 10.1 7.2 7.5C9.5 8.5 11.1 10.9 12 14Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M12 14C15.2 12.6 16.8 10.1 16.8 7.5C14.5 8.5 12.9 10.9 12 14Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M5.5 15.2C6.8 17.8 9.2 19 12 19C14.8 19 17.2 17.8 18.5 15.2H5.5Z"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'Gift':
    default:
      return <Gift className="h-5 w-5" strokeWidth={1.6} />;
  }
}

export function ServiceCategories({ activeCategory, onSelectCategory }) {
  const handleClick = (categoryId) => {
    const nextCategory = activeCategory === categoryId ? 'all' : categoryId;
    onSelectCategory(nextCategory);
    const el = document.getElementById('creations');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="services"
      aria-label="Flower Service Categories"
      className="relative z-20 -mt-8 sm:-mt-10 lg:-mt-12 px-4 sm:px-6 lg:px-8"
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55 }}
        className="mx-auto max-w-6xl rounded-2xl bg-[#FFFDF9] border border-[#C9AE70]/25 shadow-[0_14px_36px_-14px_rgba(23,59,56,0.14)]"
      >
        <div className="flex lg:grid lg:grid-cols-6 overflow-x-auto no-scrollbar snap-x snap-mandatory divide-x divide-[#C9AE70]/25">
          {SERVICE_CATEGORIES.map((category) => {
            const active = activeCategory === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => handleClick(category.id)}
                aria-pressed={active}
                className={`group relative min-w-[132px] sm:min-w-[150px] lg:min-w-0 snap-start flex flex-col items-center justify-center gap-2.5 px-3 py-4 sm:py-5 text-center transition-colors cursor-pointer ${
                  active ? 'bg-[#E8EEE3]/75' : 'hover:bg-[#F8F1E5]/70'
                }`}
              >
                <motion.span
                  whileHover={{ y: -2 }}
                  transition={{ duration: 0.2 }}
                  className={`flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-full transition-colors duration-200 ${
                    active
                      ? 'bg-[#064E4A] text-white ring-2 ring-[#C9AE70]/60'
                      : 'bg-[#F1F5EC] text-[#064E4A] group-hover:bg-[#E8EEE3]'
                  }`}
                >
                  <ServiceIcon iconName={category.iconName} active={active} />
                </motion.span>

                <span
                  className={`whitespace-pre-line text-xs sm:text-[13px] font-medium leading-snug ${
                    active ? 'text-[#064E4A] font-semibold' : 'text-[#173B38]'
                  }`}
                >
                  {category.shortLabel}
                </span>

                {/* Active Bottom Indicator */}
                {active && (
                  <motion.span
                    layoutId="service-category-active"
                    className="absolute bottom-0 left-4 right-4 h-[2.5px] rounded-full bg-[#064E4A]"
                  />
                )}
              </button>
            );
          })}
        </div>
      </motion.div>
    </section>
  );
}
