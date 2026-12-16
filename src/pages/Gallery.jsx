import { useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Search, Sparkles, ArrowLeft } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PromotionalBanner } from '../components/PromotionalBanner';
import { GalleryCard } from '../components/GalleryCard';
import { GalleryLightbox } from '../components/GalleryLightbox';
import { BotanicalDivider } from '../components/BotanicalDecor';
import { BotanicalWindLayer } from '../components/BotanicalWindLayer';
import { GALLERY_ITEMS } from '../data/gallery';
import { SERVICE_CATEGORIES } from '../data/services';

export function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('category') || 'all';
  const [activeCategory, setActiveCategory] = useState(initialCat);
  const [query, setQuery] = useState('');
  const [lightboxItem, setLightboxItem] = useState(null);

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      setSearchParams({});
    } else {
      setSearchParams({ category: catId });
    }
  };

  const filteredItems = useMemo(() => {
    return GALLERY_ITEMS.filter((item) => {
      const matchesCat =
        activeCategory === 'all' || item.categories.includes(activeCategory);
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [activeCategory, query]);

  return (
    <div className="relative min-h-screen flex flex-col bg-[#FFF9EF] text-[#173B38]">
      <BotanicalWindLayer />
      <Navbar />

      <main className="relative z-10 flex-1 pt-26 sm:pt-30 pb-10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#064E4A] hover:underline mb-4"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Home
          </Link>

          <div className="text-center mb-8">
            <BotanicalDivider className="mb-2.5" />
            <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-[#064E4A]">
              Our Creations Gallery
            </h1>
            <p className="mt-2 text-sm sm:text-base text-[#173B38]/80 max-w-2xl mx-auto">
              Explore signature UM Flowers garlands, workshop craftsmanship, and
              custom-made-to-order floral inspirations across weddings, poojas, and
              events.
            </p>
            <p className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-[#E8EEE3] px-3.5 py-1 text-[11px] font-medium text-[#064E4A]">
              <Sparkles className="h-3 w-3" />
              All custom garlands &amp; decorations are handcrafted fresh to order
            </p>
          </div>

          {/* Search & Category Filter Controls */}
          <div className="mb-8 space-y-4">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={() => handleCategoryChange('all')}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  activeCategory === 'all'
                    ? 'bg-[#064E4A] text-white shadow-xs'
                    : 'bg-white border border-[#C9AE70]/35 text-[#173B38] hover:bg-[#E8EEE3]'
                }`}
              >
                All Creations ({GALLERY_ITEMS.length})
              </button>
              {SERVICE_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    activeCategory === cat.id
                      ? 'bg-[#064E4A] text-white shadow-xs'
                      : 'bg-white border border-[#C9AE70]/35 text-[#173B38] hover:bg-[#E8EEE3]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="mx-auto max-w-md relative">
              <Search className="h-4 w-4 text-[#064E4A]/60 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search rose garlands, jasmine, pooja, mandap..."
                aria-label="Search floral gallery"
                className="w-full rounded-full border border-[#C9AE70]/40 bg-[#FFFDF9] pl-10 pr-4 py-2.5 text-sm text-[#173B38] placeholder:text-[#173B38]/45 focus:border-[#064E4A] focus:outline-none focus:ring-2 focus:ring-[#064E4A]/15"
              />
            </div>
          </div>

          {/* Gallery Grid */}
          {filteredItems.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5"
            >
              {filteredItems.map((item, idx) => (
                <GalleryCard
                  key={item.id}
                  item={item}
                  index={idx}
                  onOpen={setLightboxItem}
                />
              ))}
            </motion.div>
          ) : (
            <div className="rounded-2xl border border-[#C9AE70]/30 bg-white/70 p-10 text-center">
              <p className="font-serif text-xl text-[#064E4A]">
                No floral items matched &ldquo;{query}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  handleCategoryChange('all');
                }}
                className="mt-4 rounded-full bg-[#064E4A] px-5 py-2 text-xs font-medium text-white hover:bg-[#033B39] cursor-pointer"
              >
                Show All Creations
              </button>
            </div>
          )}
        </div>

        <div className="mt-8">
          <PromotionalBanner />
        </div>
      </main>

      <Footer />

      <GalleryLightbox
        items={filteredItems}
        activeItem={lightboxItem}
        onClose={() => setLightboxItem(null)}
        onSelectItem={setLightboxItem}
      />
    </div>
  );
}
