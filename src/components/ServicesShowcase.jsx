import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Grid, Scissors, Sparkles, Droplets } from 'lucide-react';
import {
  SALON_IMAGES,
  SERVICE_CATEGORIES,
  SERVICES_LIST,
} from '../data/salonData';
import MediaImage from './MediaImage';

const CATEGORY_ICONS = {
  all: Grid,
  'hair-treatments': Droplets,
  'beauty-skincare': Sparkles,
  'haircuts-grooming': Scissors,
};

export default function ServicesShowcase({
  initialCategory = 'all',
  maxItems = null,
  onSelectService,
  showEditorialCells = true,
}) {
  const [activeCategory, setActiveCategory] = useState(initialCategory);
  const navigate = useNavigate();

  useEffect(() => {
    setActiveCategory(initialCategory);
  }, [initialCategory]);

  const currentCategoryObj =
    SERVICE_CATEGORIES.find((c) => c.id === activeCategory) || SERVICE_CATEGORIES[0];

  const filteredServices =
    activeCategory === 'all'
      ? SERVICES_LIST
      : SERVICES_LIST.filter((item) => item.category === activeCategory);

  const displayedServices = maxItems ? filteredServices.slice(0, maxItems) : filteredServices;

  const getCountForCategory = (catId) => {
    if (catId === 'all') return SERVICES_LIST.length;
    return SERVICES_LIST.filter((s) => s.category === catId).length;
  };

  const handleBookService = (service) => {
    navigate(`/book-appointment?service=${encodeURIComponent(service.name)}`);
  };

  return (
    <section className="w-full">
      {/* Reference Header: OUR [SERVICES] */}
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-5 mb-12 md:mb-16">
        <span className="editorial-headline text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-[#080808]">
          OUR
        </span>
        <span className="relative inline-flex items-center justify-center px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#080808]">
          <span className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-[#080808]" />
          <span className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-[#080808]" />
          <span className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-[#080808]" />
          <span className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-[#080808]" />
          SERVICES
        </span>
        <span className="editorial-headline text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-[#080808]">
          MENU
        </span>
      </div>

      {/* 4 Architectural Category Selector Boxes matching Frames 00:06-00:11 */}
      <div
        role="tablist"
        aria-label="Service categories"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-12 md:mb-16"
      >
        {SERVICE_CATEGORIES.map((category) => {
          const isActive = activeCategory === category.id;
          const IconComponent = CATEGORY_ICONS[category.id] || Grid;
          const count = getCountForCategory(category.id);

          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => setActiveCategory(category.id)}
              className={`group relative h-32 sm:h-36 p-5 text-left border transition-colors duration-200 overflow-hidden flex flex-col justify-between ${
                isActive
                  ? 'border-[#080808] text-white'
                  : 'border-[#D5D1CA] hover:border-[#080808] text-[#080808] hover:text-white bg-white'
              }`}
            >
              {/* Photographic reveal on active / hover */}
              <div
                className={`absolute inset-0 transition-opacity duration-200 pointer-events-none ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
              >
                <MediaImage
                  src={category.image}
                  alt={category.label}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/55" />
              </div>

              <div className="relative z-10 flex justify-end">
                <IconComponent className="w-4 h-4 opacity-80" strokeWidth={1.75} />
              </div>

              <div className="relative z-10 space-y-0.5">
                <span className="block font-display text-sm sm:text-base font-bold uppercase tracking-tight">
                  {category.label}
                </span>
                <span
                  className={`block text-xs tabular-nums ${
                    isActive
                      ? 'text-white/80'
                      : 'text-[#5A5854] group-hover:text-white/80'
                  }`}
                >
                  {count} services
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Category Editorial Description Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start pb-10 mb-0">
        <div className="lg:col-span-5">
          <h3 className="editorial-subhead text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
            {currentCategoryObj.title}
          </h3>
        </div>
        <div className="lg:col-span-7">
          <p className="text-sm sm:text-base text-[#5A5854] leading-relaxed max-w-2xl">
            {currentCategoryObj.description}
          </p>
        </div>
      </div>

      {/* Thin-Bordered Architectural Services Grid matching Frame 00:12 */}
      <div className="border-t border-l border-[#080808] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4">
        {displayedServices.map((service, index) => {
          const cards = [];

          // Insert editorial photo block at index 4 matching reference grid rhythm
          if (showEditorialCells && index === 4) {
            cards.push(
              <div
                key="editorial-photo-cell"
                className="border-r border-b border-[#080808] md:col-span-2 aspect-[16/10] md:aspect-auto md:min-h-[260px] overflow-hidden bg-[#F5F2ED]"
              >
                <MediaImage
                  src={
                    activeCategory === 'haircuts-grooming'
                      ? SALON_IMAGES.groomingStyling
                      : SALON_IMAGES.facialTreatment
                  }
                  alt="ONE-100 luxury treatment ritual"
                  className="w-full h-full object-cover"
                />
              </div>
            );
          }

          // Insert typographic anchor cell matching Frame 00:12 ("OUR SERVICES")
          if (showEditorialCells && index === 5) {
            cards.push(
              <div
                key="editorial-typo-cell"
                className="border-r border-b border-[#080808] p-6 sm:p-8 flex flex-col items-center justify-center text-center bg-[#F5F2ED] min-h-[220px]"
              >
                <span className="text-xs uppercase tracking-[0.18em] text-[#5A5854] mb-2">
                  ONE-100 STUDIO
                </span>
                <span className="font-display text-xl font-bold uppercase tracking-tight text-[#080808]">
                  BESPOKE CARE
                </span>
              </div>
            );
          }

          cards.push(
            <article
              key={service.id}
              className="group border-r border-b border-[#080808] p-6 sm:p-7 flex flex-col justify-between bg-white hover:bg-[#FAF8F5] transition-colors duration-150 min-h-[260px]"
            >
              <div className="space-y-3">
                <div className="space-y-1">
                  <h4 className="font-display text-base sm:text-lg font-bold uppercase tracking-tight text-[#080808]">
                    {service.name}
                  </h4>
                  <p className="text-base font-semibold text-[#080808] tabular-nums">
                    {service.price}
                  </p>
                </div>
                <p className="text-sm text-[#5A5854] leading-relaxed">
                  {service.shortDesc}
                </p>
              </div>

              <div className="pt-6 mt-4 space-y-4">
                <div className="flex items-center gap-1.5 text-xs text-[#5A5854] tabular-nums">
                  <Clock className="w-3.5 h-3.5" />
                  <span>{service.duration}</span>
                </div>

                <div className="flex items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => handleBookService(service)}
                    className="px-4 py-2 bg-[#080808] text-white text-xs uppercase tracking-[0.1em] font-semibold hover:bg-[#2A2927] transition-colors whitespace-nowrap"
                  >
                    Book Now
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectService && onSelectService(service)}
                    className="text-xs font-semibold text-[#080808] underline underline-offset-4 hover:opacity-70 transition-opacity whitespace-nowrap"
                  >
                    Learn More
                  </button>
                </div>
              </div>
            </article>
          );

          return cards;
        })}
      </div>
    </section>
  );
}
