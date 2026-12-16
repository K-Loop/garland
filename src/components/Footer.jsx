import { Link, useLocation, useNavigate } from 'react-router-dom';
import { InstagramIcon } from './BrandIcons';
import { BUSINESS_CONFIG } from '../config/business';
import logoImg from '../assets/logo.png';

export function Footer() {
  const location = useLocation();
  const navigate = useNavigate();

  const handleScrollSection = (e, sectionId) => {
    e.preventDefault();
    if (location.pathname === '/') {
      if (sectionId === 'hero') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      const el = document.getElementById(sectionId);
      if (el) {
        const y = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    } else {
      navigate(sectionId === 'hero' ? '/' : `/#${sectionId}`);
    }
  };

  return (
    <footer className="relative z-10 bg-[#FAF4E8] border-t border-[#C9AE70]/30 text-[#173B38]">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Upper Row */}
        <div className="py-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Original Logo & Brand Name */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src={logoImg}
              alt="UM Flowers Services Logo"
              className="h-12 w-12 object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col leading-none">
              <span className="font-serif text-base font-semibold tracking-[0.14em] text-[#064E4A]">
                {BUSINESS_CONFIG.shortName}
              </span>
              <span className="font-sans text-[10px] font-medium tracking-[0.34em] text-[#173B38]/80 mt-1">
                {BUSINESS_CONFIG.subtitle}
              </span>
            </div>
          </Link>

          {/* Navigation Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-5 sm:gap-7 text-sm font-medium"
          >
            <a
              href="/#hero"
              onClick={(e) => handleScrollSection(e, 'hero')}
              className="hover:text-[#064E4A] transition-colors"
            >
              Home
            </a>
            <a
              href="/#services"
              onClick={(e) => handleScrollSection(e, 'services')}
              className="hover:text-[#064E4A] transition-colors"
            >
              Our Services
            </a>
            <a
              href="/#creations"
              onClick={(e) => handleScrollSection(e, 'creations')}
              className="hover:text-[#064E4A] transition-colors"
            >
              Gallery
            </a>
            <a
              href="/#about"
              onClick={(e) => handleScrollSection(e, 'about')}
              className="hover:text-[#064E4A] transition-colors"
            >
              About
            </a>
            <a
              href="/#contact"
              onClick={(e) => handleScrollSection(e, 'contact')}
              className="hover:text-[#064E4A] transition-colors"
            >
              Contact
            </a>
          </nav>

          {/* Instagram & Follow Us */}
          <div className="flex items-center gap-3.5 text-sm font-medium">
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Visit ${BUSINESS_CONFIG.instagramHandle} on Instagram`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#064E4A]/25 bg-white/70 text-[#064E4A] hover:bg-[#064E4A] hover:text-white transition-colors"
            >
              <InstagramIcon className="h-4 w-4" />
            </a>
            <span className="h-4 w-[1px] bg-[#C9AE70]/50" aria-hidden="true" />
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#064E4A] transition-colors"
            >
              Follow Us
            </a>
          </div>
        </div>

        {/* Thin Gold Divider */}
        <div className="border-t border-[#C9AE70]/30" />

        {/* Bottom Copyright Row */}
        <div className="py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#173B38]/80">
          <p>
            &copy; {BUSINESS_CONFIG.copyrightYear} UM Flowers Services. All rights reserved.
          </p>
          <p className="font-medium text-[#064E4A]">
            {BUSINESS_CONFIG.footerMotto} <span aria-label="heart">❤️</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
