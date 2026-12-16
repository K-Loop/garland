import { motion } from 'motion/react';

/**
 * Centered lotus botanical ornament with flanking gold rules (used above section headings).
 */
export function BotanicalDivider({ className = '' }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 select-none ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#C9AE70]/70" />
      <svg
        width="30"
        height="20"
        viewBox="0 0 36 24"
        fill="none"
        className="text-[#064E4A] shrink-0"
      >
        <path
          d="M18 3C16.2 7.2 15.5 11.4 18 16.5C20.5 11.4 19.8 7.2 18 3Z"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 16.5C13.6 14.5 10.6 10.7 10.5 6.4C13.4 8 16.2 11.5 18 16.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 16.5C22.4 14.5 25.4 10.7 25.5 6.4C22.6 8 19.8 11.5 18 16.5Z"
          stroke="currentColor"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 16.5C12.5 17 8 14.8 6.5 11.3C10 11.8 14.2 13.7 18 16.5Z"
          stroke="#C9AE70"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M18 16.5C23.5 17 28 14.8 29.5 11.3C26 11.8 21.8 13.7 18 16.5Z"
          stroke="#C9AE70"
          strokeWidth="1.15"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#C9AE70]/70" />
    </div>
  );
}

/**
 * Delicate botanical leaf spray matching the soft gold / sage line-art along section edges.
 */
export function BotanicalLeafSpray({ className = '', flip = false }) {
  return (
    <svg
      viewBox="0 0 180 220"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${
        flip ? '-scale-x-100' : ''
      } ${className}`}
    >
      <path
        d="M14 205C42 155 78 106 142 36"
        stroke="#C9AE70"
        strokeWidth="1.1"
        strokeOpacity="0.55"
        strokeLinecap="round"
      />
      <path
        d="M52 152C30 138 18 118 22 92C44 98 58 122 52 152Z"
        stroke="#A7B59A"
        strokeWidth="1.1"
        strokeOpacity="0.65"
      />
      <path
        d="M66 134C88 128 112 136 124 156C102 160 80 150 66 134Z"
        stroke="#C9AE70"
        strokeWidth="1.05"
        strokeOpacity="0.5"
      />
      <path
        d="M84 108C60 92 52 68 60 44C80 56 92 80 84 108Z"
        stroke="#A7B59A"
        strokeWidth="1.1"
        strokeOpacity="0.6"
      />
      <path
        d="M104 82C126 76 148 82 162 102C140 106 118 98 104 82Z"
        stroke="#C9AE70"
        strokeWidth="1.05"
        strokeOpacity="0.5"
      />
      <path
        d="M126 54C116 34 122 14 140 6C146 24 140 42 126 54Z"
        stroke="#A7B59A"
        strokeWidth="1.05"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

/**
 * Large translucent Soft Gold lotus line-art seen behind the About section right edge.
 */
export function BotanicalLotusWatermark({ className = '' }) {
  return (
    <svg
      viewBox="0 0 260 180"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${className}`}
    >
      <path
        d="M130 22C112 58 106 96 130 142C154 96 148 58 130 22Z"
        stroke="#C9AE70"
        strokeWidth="1.2"
        strokeOpacity="0.48"
      />
      <path
        d="M130 142C94 120 74 86 76 48C104 64 122 100 130 142Z"
        stroke="#C9AE70"
        strokeWidth="1.15"
        strokeOpacity="0.42"
      />
      <path
        d="M130 142C166 120 186 86 184 48C156 64 138 100 130 142Z"
        stroke="#C9AE70"
        strokeWidth="1.15"
        strokeOpacity="0.42"
      />
      <path
        d="M130 142C76 142 36 120 22 86C58 92 98 112 130 142Z"
        stroke="#C9AE70"
        strokeWidth="1.1"
        strokeOpacity="0.35"
      />
      <path
        d="M130 142C184 142 224 120 238 86C202 92 162 112 130 142Z"
        stroke="#C9AE70"
        strokeWidth="1.1"
        strokeOpacity="0.35"
      />
      <path
        d="M52 152C95 148 165 148 208 152"
        stroke="#C9AE70"
        strokeWidth="1"
        strokeOpacity="0.32"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Floating rose petal particles around the Hero transition (organic, restrained drift).
 */
export function FloatingPetals() {
  const petals = [
    { top: '16%', left: '43%', size: 16, rotate: 28, delay: 0, duration: 7.5 },
    { top: '34%', left: '46%', size: 12, rotate: -35, delay: 1.4, duration: 8.5 },
    { top: '60%', left: '41%', size: 18, rotate: 52, delay: 0.7, duration: 9 },
    { top: '26%', left: '53%', size: 13, rotate: -18, delay: 2.1, duration: 8 },
  ];

  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden hidden lg:block z-10"
      aria-hidden="true"
    >
      {petals.map((petal, idx) => (
        <motion.svg
          key={idx}
          viewBox="0 0 24 24"
          style={{
            top: petal.top,
            left: petal.left,
            width: petal.size,
            height: petal.size,
          }}
          className="absolute drop-shadow-sm"
          initial={{ opacity: 0, y: -6, rotate: petal.rotate }}
          animate={{
            opacity: [0.65, 0.9, 0.65],
            y: [0, -9, 3, 0],
            x: [0, 4, -3, 0],
            rotate: [petal.rotate, petal.rotate + 8, petal.rotate - 5, petal.rotate],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'easeInOut',
          }}
        >
          <path
            d="M12 2C17.5 4.5 21 10.5 19 16.5C17 21.5 11.5 22.5 7 19.5C3.2 16.8 3.5 9.8 12 2Z"
            fill={idx % 2 === 0 ? '#A61C3C' : '#C9385A'}
          />
          <path
            d="M12 4C15.5 7.5 16.5 13 13 18.5"
            stroke="#DF7088"
            strokeWidth="0.9"
            strokeOpacity="0.6"
            fill="none"
          />
        </motion.svg>
      ))}
    </div>
  );
}
