import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { Heart, Sparkles, MessageCircle } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Hero } from '../components/Hero';
import { ServiceCategories } from '../components/ServiceCategories';
import { OurCreations } from '../components/OurCreations';
import { WhyChooseUs } from '../components/WhyChooseUs';
import { About } from '../components/About';
import { Testimonials } from '../components/Testimonials';
import { PromotionalBanner } from '../components/PromotionalBanner';
import { ContactForm } from '../components/ContactForm';
import { WhatsAppButton } from '../components/WhatsAppButton';
import { Footer } from '../components/Footer';
import { BotanicalDivider } from '../components/BotanicalDecor';
import { BotanicalWindLayer } from '../components/BotanicalWindLayer';
import { InstagramIcon } from '../components/BrandIcons';
import { BUSINESS_CONFIG } from '../config/business';

export function Home() {
  const [activeCategory, setActiveCategory] = useState('all');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.replace('#', '');
      const el = document.getElementById(targetId);
      if (el) {
        setTimeout(() => {
          const y = el.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: y, behavior: 'smooth' });
        }, 80);
      }
    }
  }, [location.hash]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FFF9EF] text-[#173B38]">
      {/* Site-wide wind-blown flowers changing colour & moving with scroll */}
      <BotanicalWindLayer />

      {/* Always-visible Fixed Sticky Navbar */}
      <Navbar onSelectHomeCategory={setActiveCategory} />

      <main className="relative z-10 flex-1">
        <Hero />
        <ServiceCategories
          activeCategory={activeCategory}
          onSelectCategory={setActiveCategory}
        />
        <OurCreations
          activeCategory={activeCategory}
          onResetCategory={() => setActiveCategory('all')}
        />
        <WhyChooseUs />
        <About />
        <Testimonials />
        <PromotionalBanner />

        {/* Inline One-Page Custom Garland Enquiry & Contact Section */}
        <section
          id="contact"
          aria-label="Order and Custom Enquiries"
          className="relative py-14 sm:py-18"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <BotanicalDivider className="mb-2.5" />
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#064E4A]">
                Order &amp; Custom Enquiries
              </h2>
              <p className="mt-1.5 text-sm sm:text-base text-[#173B38]/80 max-w-xl mx-auto">
                {BUSINESS_CONFIG.supportingMessage}. Tell us about your upcoming
                wedding, pooja, or celebration.
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <aside className="lg:col-span-5 space-y-5">
                <div className="sage-panel rounded-2xl p-6 sm:p-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/85 px-3 py-1 text-xs font-medium text-[#064E4A]">
                    <Sparkles className="h-3.5 w-3.5" />
                    {BUSINESS_CONFIG.tagline}
                  </span>

                  <h3 className="mt-4 font-serif text-2xl text-[#064E4A]">
                    {BUSINESS_CONFIG.brandName}
                  </h3>
                  <p className="mt-1.5 text-sm text-[#173B38]/85">
                    {BUSINESS_CONFIG.headline}
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#064E4A]">
                    <Heart className="h-3.5 w-3.5 text-[#A61C3C]" />
                    {BUSINESS_CONFIG.craftMessage}
                  </p>

                  <div className="mt-6 space-y-3 border-t border-[#C9AE70]/30 pt-5 text-sm">
                    <a
                      href={BUSINESS_CONFIG.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl bg-white/85 px-4 py-3 border border-[#C9AE70]/25 hover:border-[#064E4A] transition-colors"
                    >
                      <span className="flex items-center gap-2.5 font-medium text-[#064E4A]">
                        <InstagramIcon className="h-4 w-4" />
                        Instagram Business
                      </span>
                      <span className="text-xs text-[#173B38]/80">
                        {BUSINESS_CONFIG.instagramHandle}
                      </span>
                    </a>

                    <a
                      href={BUSINESS_CONFIG.founderUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between rounded-xl bg-white/85 px-4 py-3 border border-[#C9AE70]/25 hover:border-[#064E4A] transition-colors"
                    >
                      <span className="flex items-center gap-2.5 font-medium text-[#064E4A]">
                        <InstagramIcon className="h-4 w-4" />
                        Founder Profile
                      </span>
                      <span className="text-xs text-[#173B38]/80">
                        {BUSINESS_CONFIG.founderHandle}
                      </span>
                    </a>
                  </div>

                  <div className="mt-5">
                    <WhatsAppButton
                      variant="teal"
                      className="w-full py-3 text-sm"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Quick Order on WhatsApp</span>
                    </WhatsAppButton>
                  </div>
                </div>
              </aside>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
