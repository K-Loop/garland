import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
} from 'motion/react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { SERVICE_CATEGORIES } from '../data/services';
import { WhatsAppButton } from './WhatsAppButton';
import { InstagramIcon, WhatsAppIcon } from './BrandIcons';
import logoImg from '../assets/logo.png';

export function Navbar({ onSelectHomeCategory }) {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  const isHome = location.pathname === '/';

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // ScrollSpy tracking active one-page section while scrolling
  useEffect(() => {
    if (!isHome) return undefined;

    const sectionIds = ['hero', 'services', 'creations', 'why-choose', 'about', 'contact'];
    const handleScrollSpy = () => {
      const scrollPos = window.scrollY + 140;
      let current = 'hero';
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollPos) {
          current = id;
        }
      }
      setActiveSection(current);
    };

    handleScrollSpy();
    window.addEventListener('scroll', handleScrollSpy, { passive: true });
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
    setServicesOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    function handleOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const scrollToSection = (e, sectionId) => {
    if (e) e.preventDefault();
    setMobileOpen(false);
    setServicesOpen(false);
    if (isHome) {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        const headerOffset = 84;
        const y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    } else {
      navigate(sectionId === 'hero' ? '/' : `/#${sectionId}`);
    }
  };

  const handleServiceSelect = (catId) => {
    setServicesOpen(false);
    setMobileOpen(false);
    if (isHome && onSelectHomeCategory) {
      onSelectHomeCategory(catId);
      const el = document.getElementById('creations');
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    } else {
      navigate(`/gallery?category=${catId}`);
    }
  };

  const navLinkClass = (active) =>
    active
      ? 'inline-flex items-center rounded-full bg-[#064E4A] px-4 py-1.5 text-sm font-medium text-white shadow-xs transition-colors'
      : 'relative inline-flex items-center px-2 py-1.5 text-sm font-medium text-[#173B38] hover:text-[#064E4A] transition-colors group';

  const isHomeActive = isHome && activeSection === 'hero';
  const isServicesActive = isHome && activeSection === 'services';
  const isGalleryActive =
    location.pathname === '/gallery' ||
    (isHome && activeSection === 'creations');
  const isAboutActive =
    isHome && (activeSection === 'about' || activeSection === 'why-choose');
  const isContactActive =
    location.pathname === '/contact' ||
    (isHome && activeSection === 'contact');

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full transition-all duration-300 ${
        scrolled || !isHome
          ? 'bg-[#FFF9EF]/96 backdrop-blur-md border-b border-[#C9AE70]/30 shadow-[0_6px_24px_-12px_rgba(23,59,56,0.16)]'
          : 'bg-[#FFF9EF]/92 backdrop-blur-sm border-b border-[#C9AE70]/20'
      }`}
    >
      {/* Top Scroll Progress Indicator */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-[#064E4A] via-[#C9AE70] to-[#064E4A] origin-left z-50 pointer-events-none"
        style={{ scaleX }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8 h-18 sm:h-20">
        {/* Left: Original Logo + Wordmark */}
        <a
          href="/#hero"
          onClick={(e) => scrollToSection(e, 'hero')}
          className="flex items-center gap-2.5 sm:gap-3 shrink-0 group focus:outline-none"
        >
          <img
            src={logoImg}
            alt="UM Flowers Services Original Logo"
            className="h-12 w-12 sm:h-14 sm:w-14 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-[1.03]"
          />
          <div className="flex flex-col leading-none">
            <span className="font-serif text-sm sm:text-lg font-semibold tracking-[0.14em] text-[#064E4A]">
              {BUSINESS_CONFIG.shortName}
            </span>
            <span className="font-sans text-[9px] sm:text-[10.5px] font-medium tracking-[0.34em] text-[#173B38]/80 mt-1">
              {BUSINESS_CONFIG.subtitle}
            </span>
          </div>
        </a>

        {/* Center: Desktop One-Page + Multi-Route Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-7"
        >
          <a
            href="/#hero"
            onClick={(e) => scrollToSection(e, 'hero')}
            className={navLinkClass(isHomeActive)}
          >
            Home
          </a>

          {/* Animated Dropdown for Our Services */}
          <div
            ref={dropdownRef}
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <button
              type="button"
              onClick={() => setServicesOpen((prev) => !prev)}
              aria-expanded={servicesOpen}
              className={`${navLinkClass(isServicesActive)} gap-1 cursor-pointer`}
            >
              <span>Our Services</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${
                  servicesOpen ? 'rotate-180' : ''
                }`}
              />
              {!isServicesActive && (
                <span className="absolute bottom-0 left-2 right-2 h-[1.5px] scale-x-0 bg-[#C9AE70] transition-transform duration-300 group-hover:scale-x-100 origin-left" />
              )}
            </button>

            <AnimatePresence>
              {servicesOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 6, scale: 0.98 }}
                  transition={{ duration: 0.18, ease: 'easeOut' }}
                  className="absolute left-1/2 -translate-x-1/2 top-full pt-2 w-72 z-50"
                >
                  <div className="rounded-2xl bg-[#FFFDF9] border border-[#C9AE70]/35 shadow-xl p-2">
                    {SERVICE_CATEGORIES.map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() => handleServiceSelect(service.id)}
                        className="w-full text-left rounded-xl px-3.5 py-2.5 hover:bg-[#E8EEE3]/70 transition-colors group cursor-pointer"
                      >
                        <p className="text-sm font-medium text-[#064E4A] group-hover:text-[#033B39]">
                          {service.label}
                        </p>
                        <p className="text-[11px] text-[#173B38]/70 line-clamp-1 mt-0.5">
                          {service.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <a
            href="/#creations"
            onClick={(e) => scrollToSection(e, 'creations')}
            className={navLinkClass(isGalleryActive)}
          >
            <span>Gallery</span>
            {!isGalleryActive && (
              <span className="absolute bottom-0 left-2 right-2 h-[1.5px] scale-x-0 bg-[#C9AE70] transition-transform duration-300 group-hover:scale-x-100 origin-left" />
            )}
          </a>

          <a
            href="/#about"
            onClick={(e) => scrollToSection(e, 'about')}
            className={navLinkClass(isAboutActive)}
          >
            <span>About</span>
            {!isAboutActive && (
              <span className="absolute bottom-0 left-2 right-2 h-[1.5px] scale-x-0 bg-[#C9AE70] transition-transform duration-300 group-hover:scale-x-100 origin-left" />
            )}
          </a>

          <a
            href="/#contact"
            onClick={(e) => scrollToSection(e, 'contact')}
            className={navLinkClass(isContactActive)}
          >
            <span>Contact</span>
            {!isContactActive && (
              <span className="absolute bottom-0 left-2 right-2 h-[1.5px] scale-x-0 bg-[#C9AE70] transition-transform duration-300 group-hover:scale-x-100 origin-left" />
            )}
          </a>
        </nav>

        {/* Right: Order on WhatsApp + Mobile Hamburger */}
        <div className="flex items-center gap-2.5">
          <WhatsAppButton
            variant="teal"
            className="hidden sm:inline-flex px-4 py-2 text-xs sm:text-sm"
          >
            <WhatsAppIcon className="h-4 w-4" />
            <span>Order on WhatsApp</span>
          </WhatsAppButton>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#064E4A]/20 bg-white/80 text-[#064E4A] hover:bg-[#E8EEE3] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Animated Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden overflow-hidden border-t border-[#C9AE70]/25 bg-[#FFF9EF]/98 backdrop-blur-md"
          >
            <div className="px-4 py-5 space-y-2">
              <a
                href="/#hero"
                onClick={(e) => scrollToSection(e, 'hero')}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isHomeActive
                    ? 'bg-[#064E4A] text-white'
                    : 'text-[#173B38] hover:bg-[#E8EEE3]'
                }`}
              >
                Home
              </a>

              <div>
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm font-medium text-[#173B38] hover:bg-[#E8EEE3] cursor-pointer"
                >
                  <span>Our Services</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform ${
                      mobileServicesOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                <AnimatePresence>
                  {mobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden pl-4 pr-2 pt-1 space-y-1"
                    >
                      {SERVICE_CATEGORIES.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          onClick={() => handleServiceSelect(s.id)}
                          className="block w-full text-left rounded-lg px-3 py-2 text-xs font-medium text-[#064E4A] hover:bg-[#E8EEE3]/80 cursor-pointer"
                        >
                          {s.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <a
                href="/#creations"
                onClick={(e) => scrollToSection(e, 'creations')}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isGalleryActive
                    ? 'bg-[#064E4A] text-white'
                    : 'text-[#173B38] hover:bg-[#E8EEE3]'
                }`}
              >
                Gallery
              </a>

              <a
                href="/#about"
                onClick={(e) => scrollToSection(e, 'about')}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isAboutActive
                    ? 'bg-[#064E4A] text-white'
                    : 'text-[#173B38] hover:bg-[#E8EEE3]'
                }`}
              >
                About
              </a>

              <a
                href="/#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                className={`block rounded-xl px-4 py-2.5 text-sm font-medium ${
                  isContactActive
                    ? 'bg-[#064E4A] text-white'
                    : 'text-[#173B38] hover:bg-[#E8EEE3]'
                }`}
              >
                Contact
              </a>

              <div className="pt-3 border-t border-[#C9AE70]/25 flex flex-col gap-2.5">
                <WhatsAppButton
                  variant="teal"
                  className="w-full py-2.5 text-sm"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  <span>Order on WhatsApp</span>
                </WhatsAppButton>

                <a
                  href={BUSINESS_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#064E4A]/25 px-4 py-2 text-xs font-medium text-[#064E4A] hover:bg-[#E8EEE3]"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Follow {BUSINESS_CONFIG.instagramHandle}</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
