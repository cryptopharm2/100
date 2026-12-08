import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MapPin, MessageCircle, Phone, Plus } from 'lucide-react';
import {
  SALON_IMAGES,
  SALON_INFO,
  SERVICES_LIST,
  WHY_CHOOSE_US,
  buildWhatsAppDirectUrl,
} from '../data/salonData';
import MediaImage from '../components/MediaImage';
import ServicesShowcase from '../components/ServicesShowcase';
import ServiceDetailModal from '../components/ServiceDetailModal';
import BookingFormSection from '../components/BookingFormSection';

const HOME_THREE_CARDS = [
  {
    id: 'hair-treatments',
    title: 'HAIR & HAIR TREATMENTS',
    countLabel: `${SERVICES_LIST.filter((s) => s.category === 'hair-treatments').length} services`,
    image: SALON_IMAGES.hairTreatments,
    link: '/services?category=hair-treatments',
  },
  {
    id: 'beauty-skincare',
    title: 'BEAUTY & SKINCARE',
    countLabel: `${SERVICES_LIST.filter((s) => s.category === 'beauty-skincare').length} services`,
    image: SALON_IMAGES.beautySkincare,
    link: '/services?category=beauty-skincare',
  },
  {
    id: 'haircuts-grooming',
    title: 'HAIRCUTS & GROOMING',
    countLabel: `${SERVICES_LIST.filter((s) => s.category === 'haircuts-grooming').length} services`,
    image: SALON_IMAGES.salonInterior,
    link: '/services?category=haircuts-grooming',
  },
];

export default function HomePage() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="bg-white text-[#080808]">
      {/* 1. HERO SECTION — Matches Reference Frame 00:00 */}
      <section className="relative w-full min-h-[92vh] lg:min-h-screen flex flex-col justify-end overflow-hidden bg-[#1A1816]">
        <div className="absolute inset-0">
          <MediaImage
            src={SALON_IMAGES.heroPortrait}
            alt="Radiant sunlit beauty portrait at ONE-100 CUT AND BEAUTY SALON"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-black/35"
          />
        </div>

        <div className="relative z-10 w-full max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-6 sm:pb-10 pt-32">
          <h1 className="font-display text-[12.2vw] sm:text-[11.2vw] xl:text-[11rem] font-bold uppercase text-white leading-[0.84] tracking-[-0.045em] select-none">
            BEAUTY SALON
          </h1>
        </div>
      </section>

      {/* 2. INTRODUCTION SECTION — Matches Reference Frames 00:01 - 00:03 */}
      <section className="py-24 sm:py-32 lg:py-36 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 text-center space-y-8">
          <div className="flex justify-center">
            <Link
              to="/about"
              className="relative inline-flex items-center justify-center px-4 py-2 text-[11px] uppercase tracking-[0.18em] font-semibold text-[#080808] hover:opacity-70 transition-opacity"
            >
              <span className="absolute top-0 left-0 w-2 h-2 border-t border-l border-[#080808]" />
              <span className="absolute top-0 right-0 w-2 h-2 border-t border-r border-[#080808]" />
              <span className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-[#080808]" />
              <span className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-[#080808]" />
              ABOUT US
            </Link>
          </div>

          <h2 className="editorial-headline text-3xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-bold uppercase text-[#080808] max-w-5xl mx-auto">
            WE HELP CREATE MOMENTS OF BEAUTY FOR YOU AND YOUR GLOW.
          </h2>

          <p className="text-sm sm:text-base text-[#5A5854] max-w-xl mx-auto leading-relaxed">
            ONE-100 CUT AND BEAUTY SALON is a premier beauty sanctuary in Ibeju Lekki, offering
            expert care for hair, skin, and precision grooming. Every visit begins with a personal
            consultation tailored to your natural texture and individual radiance.
          </p>

          <div>
            <Link
              to="/about"
              className="editorial-link text-sm font-medium text-[#080808]"
            >
              Read More
            </Link>
          </div>
        </div>
      </section>

      {/* 3. OUR SERVICES 3-COLUMN PHOTOGRAPHIC SECTION — Matches Reference Frame 00:04 */}
      <section className="pb-24 sm:pb-32 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <h2 className="editorial-headline text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-center text-[#080808] mb-12 md:mb-16">
            OUR SERVICES
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-7">
            {HOME_THREE_CARDS.map((card) => (
              <Link
                key={card.id}
                to={card.link}
                className="group relative aspect-square overflow-hidden bg-[#EAE5DC] block"
              >
                <MediaImage
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-6 sm:p-7 flex items-end justify-between gap-4">
                  <div className="space-y-1">
                    <h3 className="font-display text-lg sm:text-xl font-bold uppercase tracking-tight text-white">
                      {card.title}
                    </h3>
                    <p className="text-xs text-white/80 tabular-nums">{card.countLabel}</p>
                  </div>

                  <span
                    aria-hidden="true"
                    className="w-10 h-10 bg-white text-[#080808] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-105"
                  >
                    <Plus className="w-4 h-4" strokeWidth={2} />
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-10 sm:mt-12">
            <Link
              to="/services"
              className="editorial-link text-sm font-medium text-[#080808]"
            >
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* 4. FEATURED INTERACTIVE SERVICES SHOWCASE — Matches Reference Frames 00:06 - 00:13 */}
      <section className="py-20 sm:py-28 border-t border-[#E2DFDA] bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <ServicesShowcase
            initialCategory="all"
            maxItems={8}
            onSelectService={setSelectedService}
            showEditorialCells={true}
          />

          <div className="mt-12 flex justify-center">
            <Link
              to="/services"
              className="px-8 py-4 border border-[#080808] text-xs uppercase tracking-[0.14em] font-semibold text-[#080808] hover:bg-[#080808] hover:text-white transition-colors"
            >
              Explore Full Service Menu
            </Link>
          </div>
        </div>
      </section>

      {/* 5. BEAUTY EXPERIENCE EDITORIAL SECTION */}
      <section className="py-24 sm:py-32 bg-[#F5F2ED] border-t border-[#E2DFDA]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
            <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="aspect-[3/4] sm:aspect-auto sm:h-full overflow-hidden bg-[#EAE5DC]">
                <MediaImage
                  src={SALON_IMAGES.facialTreatment}
                  alt="Esthetician applying botanical facial mask at ONE-100"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[3/4] sm:aspect-auto sm:h-full overflow-hidden bg-[#EAE5DC]">
                <MediaImage
                  src={SALON_IMAGES.groomingStyling}
                  alt="Master stylist performing precision haircut and grooming"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between py-2 space-y-10">
              <div className="space-y-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold">
                  The ONE-100 Experience
                </p>
                <h2 className="editorial-headline text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#080808]">
                  CRAFTED FOR CALM, CONFIDENCE &amp; RADIANCE.
                </h2>
                <p className="text-base text-[#5A5854] leading-relaxed max-w-xl">
                  From the moment you step off Alh. Kamaldeen Oritola Drive into our sunlit
                  travertine studio, every detail slows down. Whether you are visiting for a
                  restorative scalp steam, a luminous glow facial, or a tailored haircut, our team
                  combines clinical precision with warm Lagos hospitality.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-8 border-t border-[#D8D3CA]">
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#080808] tabular-nums">
                    100%
                  </p>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#5A5854] mt-1">
                    Sterilized Tools &amp; Fresh Linens
                  </p>
                </div>
                <div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#080808] tabular-nums">
                    18+
                  </p>
                  <p className="text-xs uppercase tracking-[0.12em] text-[#5A5854] mt-1">
                    Curated Hair, Skin &amp; Cut Rituals
                  </p>
                </div>
              </div>

              <div>
                <Link
                  to="/hair-beauty"
                  className="inline-flex items-center gap-2 px-7 py-4 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors"
                >
                  <span>Discover Hair &amp; Beauty</span>
                  <ArrowUpRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US SECTION */}
      <section className="py-24 sm:py-32 bg-white border-t border-[#E2DFDA]">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start mb-14">
            <div className="lg:col-span-5">
              <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold mb-3">
                Our Standard
              </p>
              <h2 className="editorial-headline text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#080808]">
                WHY CHOOSE ONE-100
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-6">
              <p className="text-base text-[#5A5854] leading-relaxed max-w-2xl">
                True luxury is consistency—clean spaces, honest consultations, quality formulations,
                and specialists who take pride in the smallest finishing line.
              </p>
            </div>
          </div>

          <div className="border-t border-[#080808]">
            {WHY_CHOOSE_US.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 sm:py-9 border-b border-[#E2DFDA] items-baseline"
              >
                <div className="md:col-span-2 font-display text-xl sm:text-2xl font-bold text-[#080808] tabular-nums">
                  {item.number}
                </div>
                <div className="md:col-span-4 font-display text-xl sm:text-2xl font-semibold uppercase tracking-tight text-[#080808]">
                  {item.title}
                </div>
                <div className="md:col-span-6 text-sm sm:text-base text-[#5A5854] leading-relaxed">
                  {item.description}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BOOKING SECTION */}
      <BookingFormSection />

      {/* 8. CONTACT SECTION */}
      <section className="py-24 sm:py-28 bg-white">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
            <div className="lg:col-span-5 flex flex-col justify-between space-y-8">
              <div className="space-y-5">
                <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold">
                  Visit The Salon
                </p>
                <h2 className="editorial-headline text-4xl sm:text-5xl font-bold uppercase text-[#080808]">
                  {SALON_INFO.name}
                </h2>
                <div className="space-y-4 pt-2 text-sm sm:text-base text-[#5A5854]">
                  <p className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#080808] shrink-0 mt-0.5" />
                    <span>{SALON_INFO.address}</span>
                  </p>
                  <p className="flex items-center gap-3">
                    <Phone className="w-5 h-5 text-[#080808] shrink-0" />
                    <a
                      href={SALON_INFO.phoneHref}
                      className="text-[#080808] font-semibold hover:opacity-70 transition-opacity tabular-nums"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call {SALON_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppDirectUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#080808] text-[#080808] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#F5F2ED] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={SALON_INFO.mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link text-xs uppercase tracking-[0.14em] font-semibold text-[#080808]"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>

            <div className="lg:col-span-7 min-h-[340px] border border-[#080808] bg-[#F5F2ED] overflow-hidden">
              <iframe
                title="ONE-100 CUT AND BEAUTY SALON Location Map"
                src={SALON_INFO.mapEmbedUrl}
                className="w-full h-full min-h-[340px] border-0 grayscale contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
