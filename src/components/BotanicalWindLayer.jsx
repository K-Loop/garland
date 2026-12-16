import { motion, useScroll, useTransform } from 'motion/react';

/**
 * Single swaying South Indian floral garland strand for the Hero intro.
 * Uses GPU CSS animations for smooth breeze sway & floral colour cycling.
 */
function GarlandStrand({
  xPercent,
  length = 140,
  duration = 5.5,
  delay = 0,
  altColor = false,
}) {
  const beads = Math.max(4, Math.floor(length / 24));

  return (
    <motion.div
      initial={{ opacity: 0, y: -44, scaleY: 0.35 }}
      animate={{ opacity: 1, y: 0, scaleY: 1 }}
      transition={{ duration: 1.05, delay: 0.1 + delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ left: `${xPercent}%`, transformOrigin: 'top center' }}
      className="absolute top-0 pointer-events-none select-none"
      aria-hidden="true"
    >
      <div
        className="animate-garland-sway"
        style={{
          animationDuration: `${duration}s`,
          animationDelay: `${-delay * 2}s`,
        }}
      >
        <svg
          width="38"
          height={length + 34}
          viewBox={`0 0 38 ${length + 34}`}
          fill="none"
          className="drop-shadow-[0_4px_8px_rgba(23,59,56,0.22)]"
        >
          {/* Braided gold string */}
          <line
            x1="19"
            y1="0"
            x2="19"
            y2={length + 10}
            stroke="#C9AE70"
            strokeWidth="1.8"
          />

          {/* Woven Jasmine, Leaf Wings, and Colour-Shifting Rose/Marigold Blossoms */}
          {Array.from({ length: beads }).map((_, idx) => {
            const cy = 16 + idx * 23;
            const isAccent = idx % 2 === 1;
            return (
              <g key={idx}>
                {/* Fresh green leaf wings */}
                <path
                  d={`M 19 ${cy} Q 7 ${cy - 6} 4 ${cy + 2} Q 10 ${cy + 6} 19 ${cy}`}
                  fill="#5A7E54"
                />
                <path
                  d={`M 19 ${cy} Q 31 ${cy - 6} 34 ${cy + 2} Q 28 ${cy + 6} 19 ${cy}`}
                  fill="#5A7E54"
                />
                {isAccent ? (
                  <g
                    className={
                      altColor ? 'animate-floral-cycle-alt' : 'animate-floral-cycle'
                    }
                    style={{ animationDelay: `${-idx * 1.4 - delay}s` }}
                  >
                    <circle cx="19" cy={cy} r="8" fill="currentColor" />
                    <circle
                      cx="19"
                      cy={cy}
                      r="5"
                      fill="#FFFFFF"
                      fillOpacity="0.22"
                    />
                  </g>
                ) : (
                  <circle
                    cx="19"
                    cy={cy}
                    r="6.8"
                    fill="#FFFDF6"
                    stroke="#D8C89E"
                    strokeWidth="1"
                  />
                )}
                <circle cx="19" cy={cy} r="2" fill="#C9AE70" />
              </g>
            );
          })}

          {/* Ornate Rose / Golden Bell Tassel at bottom */}
          <g
            className={altColor ? 'animate-floral-cycle' : 'animate-floral-cycle-alt'}
            style={{ animationDelay: `${-delay * 2}s` }}
          >
            <path
              d={`M 19 ${length + 4} C 10 ${length + 14}, 9 ${length + 26}, 19 ${length + 31} C 29 ${length + 26}, 28 ${length + 14}, 19 ${length + 4} Z`}
              fill="currentColor"
            />
            <circle cx="19" cy={length + 7} r="3" fill="#C9AE70" />
          </g>
        </svg>
      </div>
    </motion.div>
  );
}

/**
 * Cinematic hanging garlands draped across the Hero arch and borders.
 */
export function HangingHeroGarlands() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 top-18 sm:top-20 h-64 z-20 overflow-hidden"
    >
      {/* Mobile & Tablet subtle top-corner garlands */}
      <div className="lg:hidden">
        <GarlandStrand xPercent={4} length={72} duration={5.6} delay={0.1} />
        <GarlandStrand xPercent={84} length={84} duration={6.0} delay={0.2} altColor />
        <GarlandStrand xPercent={92} length={68} duration={5.3} delay={0.3} />
      </div>

      {/* Left ivory margin framing strands (kept cleanly outside headline block) */}
      <div className="hidden xl:block">
        <GarlandStrand xPercent={1.4} length={112} duration={5.8} delay={0.05} />
        <GarlandStrand xPercent={4.2} length={82} duration={6.4} delay={0.22} altColor />
      </div>

      {/* Curve-transition & right mandapam showcase garlands */}
      <div className="hidden lg:block">
        <GarlandStrand xPercent={49} length={102} duration={5.4} delay={0.12} altColor />
        <GarlandStrand xPercent={55} length={148} duration={6.2} delay={0.2} />
        <GarlandStrand xPercent={63} length={120} duration={5.9} delay={0.28} altColor />
        <GarlandStrand xPercent={72} length={158} duration={6.7} delay={0.36} />
        <GarlandStrand xPercent={82} length={128} duration={5.6} delay={0.44} altColor />
        <GarlandStrand xPercent={91} length={142} duration={6.3} delay={0.5} />
        <GarlandStrand xPercent={96.5} length={96} duration={5.2} delay={0.58} altColor />
      </div>
    </div>
  );
}

const WIND_BLOOMS = [
  { id: 'w1', type: 'blossom', top: '14%', left: '5%', size: 34, anim: 'a', delay: 0, alt: false },
  { id: 'w2', type: 'petal', top: '24%', left: '42%', size: 24, anim: 'b', delay: -2.5, alt: true },
  { id: 'w3', type: 'blossom', top: '34%', left: '89%', size: 38, anim: 'a', delay: -4.2, alt: false },
  { id: 'w4', type: 'petal', top: '44%', left: '8%', size: 26, anim: 'b', delay: -1.4, alt: true },
  { id: 'w5', type: 'blossom', top: '53%', left: '92%', size: 32, anim: 'a', delay: -5.8, alt: false },
  { id: 'w6', type: 'petal', top: '62%', left: '34%', size: 22, anim: 'b', delay: -3.1, alt: true },
  { id: 'w7', type: 'blossom', top: '71%', left: '6%', size: 36, anim: 'a', delay: -6.5, alt: true },
  { id: 'w8', type: 'petal', top: '79%', left: '86%', size: 26, anim: 'b', delay: -2.0, alt: false },
  { id: 'w9', type: 'blossom', top: '20%', left: '72%', size: 30, anim: 'b', delay: -4.8, alt: true },
  { id: 'w10', type: 'petal', top: '88%', left: '22%', size: 25, anim: 'a', delay: -1.1, alt: false },
  { id: 'w11', type: 'blossom', top: '40%', left: '52%', size: 28, anim: 'b', delay: -7.2, alt: false },
  { id: 'w12', type: 'petal', top: '10%', left: '26%', size: 22, anim: 'a', delay: -3.9, alt: true },
];

/**
 * Visible background wind-blown flowers & petals that continuously drift in the wind,
 * cycle naturally across floral colours, and shift position & hue tint while scrolling.
 */
export function BotanicalWindLayer() {
  const { scrollYProgress } = useScroll();
  const layerY = useTransform(scrollYProgress, [0, 1], ['0%', '-14%']);
  const scrollDriftX = useTransform(scrollYProgress, [0, 0.5, 1], [0, 42, -28]);
  const scrollTilt = useTransform(scrollYProgress, [0, 1], [0, 32]);
  const scrollFlowerColor = useTransform(
    scrollYProgress,
    [0, 0.25, 0.5, 0.75, 1],
    ['#B8254A', '#E89218', '#D85C7F', '#2E7D6B', '#B8254A']
  );

  // Noticeable yet refined scroll-linked floral wash across page sections
  const scrollTintWash = useTransform(
    scrollYProgress,
    [0, 0.3, 0.65, 1],
    [
      'rgba(184, 37, 74, 0.045)',
      'rgba(232, 146, 24, 0.055)',
      'rgba(63, 130, 114, 0.055)',
      'rgba(216, 92, 127, 0.05)',
    ]
  );

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[5] overflow-hidden"
    >
      {/* Scroll-responsive soft ambient floral wash */}
      <motion.div
        style={{ backgroundColor: scrollTintWash }}
        className="absolute inset-0"
      />

      {/* Scroll-parallax wind canvas */}
      <motion.div
        style={{ y: layerY, x: scrollDriftX }}
        className="relative h-[120%] w-full"
      >
        {WIND_BLOOMS.map((item, idx) => {
          const isScrollDrivenColor = idx % 2 === 1;
          return (
            <motion.div
              key={item.id}
              style={{
                top: item.top,
                left: item.left,
                width: item.size,
                height: item.size,
                rotate: scrollTilt,
                ...(isScrollDrivenColor ? { color: scrollFlowerColor } : {}),
              }}
              className="absolute"
            >
              {/* Inner autonomous wind-animated + colour-cycling flower */}
              <div
                className={`h-full w-full opacity-80 ${
                  item.anim === 'a' ? 'animate-wind-a' : 'animate-wind-b'
                }`}
                style={{ animationDelay: `${item.delay}s` }}
              >
                <div
                  className={`h-full w-full ${
                    isScrollDrivenColor
                      ? ''
                      : item.alt
                      ? 'animate-floral-cycle-alt'
                      : 'animate-floral-cycle'
                  }`}
                  style={
                    isScrollDrivenColor
                      ? undefined
                      : { animationDelay: `${item.delay}s` }
                  }
                >
                {item.type === 'blossom' ? (
                  <svg
                    viewBox="0 0 36 36"
                    className="h-full w-full drop-shadow-[0_2px_6px_rgba(23,59,56,0.14)]"
                  >
                    {[0, 72, 144, 216, 288].map((angle) => (
                      <ellipse
                        key={angle}
                        cx="18"
                        cy="9"
                        rx="4.8"
                        ry="7.4"
                        transform={`rotate(${angle} 18 18)`}
                        fill="currentColor"
                        fillOpacity="0.82"
                      />
                    ))}
                    <circle cx="18" cy="18" r="3.4" fill="#FFF7DF" />
                    <circle cx="18" cy="18" r="1.8" fill="#C9AE70" />
                  </svg>
                ) : (
                  <svg
                    viewBox="0 0 26 26"
                    className="h-full w-full drop-shadow-[0_2px_5px_rgba(23,59,56,0.14)]"
                  >
                    <path
                      d="M13 2C19 5 22.5 11.2 20.2 17.5C18 22.8 12.2 23.8 7.5 20.6C3.6 17.8 4.1 10.2 13 2Z"
                      fill="currentColor"
                      fillOpacity="0.85"
                    />
                    <path
                      d="M13 5C16.2 8.8 17 14 13.5 19.5"
                      stroke="#FFF7DF"
                      strokeOpacity="0.65"
                      strokeWidth="1.1"
                      fill="none"
                    />
                  </svg>
                )}
              </div>
            </div>
          </motion.div>
          );
        })}
      </motion.div>
    </div>
  );
}
