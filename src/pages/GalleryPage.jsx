import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/salonData';
import MediaImage from '../components/MediaImage';

const GALLERY_FILTERS = [
  { id: 'all', label: 'All Moments' },
  { id: 'hair-treatments', label: 'Hair & Treatments' },
  { id: 'beauty-skincare', label: 'Skincare & Beauty' },
  { id: 'haircuts-grooming', label: 'Haircuts & Grooming' },
  { id: 'salon-space', label: 'Salon Space' },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState('all');
  const [activeIndex, setActiveIndex] = useState(null);

  const visibleItems =
    filter === 'all'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.filterKey === filter);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % visibleItems.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + visibleItems.length) % visibleItems.length);
      }
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, visibleItems.length]);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  return (
    <div className="bg-white text-[#080808] pt-24 md:pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="pb-12 border-b border-[#E2DFDA] space-y-6">
          <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold">
            Visual Archive
          </p>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <h1 className="editorial-headline text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-[#080808]">
              INSIDE ONE-100
            </h1>
            <p className="text-sm sm:text-base text-[#5A5854] max-w-md leading-relaxed">
              Natural lighting, warm textures, and tranquil interiors from our studio in Ibeju
              Lekki. Select any frame to inspect full screen.
            </p>
          </div>

          {/* Interactive Filter Controls */}
          <div
            role="tablist"
            aria-label="Gallery category filter"
            className="flex flex-wrap items-center gap-2 pt-2"
          >
            {GALLERY_FILTERS.map((tab) => {
              const isSelected = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => {
                    setFilter(tab.id);
                    setActiveIndex(null);
                  }}
                  className={`px-4 py-2.5 text-xs uppercase tracking-[0.12em] font-semibold border transition-colors whitespace-nowrap ${
                    isSelected
                      ? 'bg-[#080808] text-white border-[#080808]'
                      : 'bg-white text-[#080808] border-[#D5D1CA] hover:border-[#080808]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-12">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group text-left border border-[#E2DFDA] hover:border-[#080808] transition-colors bg-white focus-visible:outline-2 focus-visible:outline-offset-4"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DC]">
                <MediaImage
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute top-3 right-3 w-9 h-9 bg-white/95 text-[#080808] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                >
                  <Maximize2 className="w-4 h-4" />
                </span>
              </div>
              <div className="p-5 space-y-1.5">
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#5A5854]">
                  {item.category}
                </p>
                <h2 className="font-display text-lg font-bold uppercase text-[#080808]">
                  {item.title}
                </h2>
                <p className="text-xs text-[#5A5854] leading-relaxed">{item.caption}</p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-16 text-center">
          <Link
            to="/book-appointment"
            className="inline-flex items-center justify-center px-8 py-4 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors"
          >
            Book Your Session
          </Link>
        </div>
      </div>

      {/* Lightbox Modal */}
      {activeItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex flex-col justify-between p-4 sm:p-8"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="flex items-center justify-between text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="text-xs uppercase tracking-[0.16em] text-white/75 tabular-nums">
              {activeIndex + 1} / {visibleItems.length} · {activeItem.category}
            </div>
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="w-11 h-11 flex items-center justify-center border border-white/25 text-white hover:bg-white hover:text-[#080808] transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="relative flex-1 flex items-center justify-center my-4 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            {visibleItems.length > 1 && (
              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex - 1 + visibleItems.length) % visibleItems.length)
                }
                aria-label="Previous image"
                className="absolute left-0 sm:left-4 z-10 w-11 h-11 bg-black/60 text-white border border-white/25 flex items-center justify-center hover:bg-white hover:text-[#080808] transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
            )}

            <img
              src={activeItem.image}
              alt={activeItem.title}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] max-w-full object-contain"
            />

            {visibleItems.length > 1 && (
              <button
                type="button"
                onClick={() => setActiveIndex((activeIndex + 1) % visibleItems.length)}
                aria-label="Next image"
                className="absolute right-0 sm:right-4 z-10 w-11 h-11 bg-black/60 text-white border border-white/25 flex items-center justify-center hover:bg-white hover:text-[#080808] transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            )}
          </div>

          <div
            className="text-center text-white space-y-1 max-w-xl mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="font-display text-lg uppercase font-bold">{activeItem.title}</h3>
            <p className="text-sm text-white/75">{activeItem.caption}</p>
          </div>
        </div>
      )}
    </div>
  );
}
