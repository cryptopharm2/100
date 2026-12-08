import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SALON_IMAGES, SALON_INFO, WHY_CHOOSE_US } from '../data/salonData';
import MediaImage from '../components/MediaImage';

export default function AboutPage() {
  return (
    <div className="bg-white text-[#080808] pt-24 md:pt-32">
      {/* Page Hero */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 md:pb-24 border-b border-[#E2DFDA]">
        <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold mb-4">
          About ONE-100 CUT AND BEAUTY SALON
        </p>
        <h1 className="editorial-headline text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-[#080808] max-w-5xl">
          BUILT ON QUIET LUXURY, PRECISION CRAFT &amp; PERSONAL CARE.
        </h1>
      </section>

      {/* Editorial Story Split */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#EAE5DC]">
            <MediaImage
              src={SALON_IMAGES.salonInterior}
              alt="ONE-100 CUT AND BEAUTY SALON architectural interior"
              loading="eager"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col justify-between space-y-8 py-2">
            <div className="space-y-5">
              <h2 className="editorial-subhead text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
                A MODERN BEAUTY SANCTUARY IN IBEJU LEKKI
              </h2>
              <p className="text-base text-[#5A5854] leading-relaxed">
                Located along Alh. Kamaldeen Oritola Drive at Ologufe Bus Stop, ONE-100 CUT AND
                BEAUTY SALON was created to elevate everyday grooming and self-care in Lagos into an
                unhurried, restorative ritual.
              </p>
              <p className="text-base text-[#5A5854] leading-relaxed">
                Rather than rushing guests through crowded chairs, we structure every session around
                diagnostic consultation, gentle botanical care, and clean architectural styling—so
                your hair, skin, and look thrive weeks after you leave the studio.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-[#E2DFDA]">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#5A5854] mb-1">
                  Location
                </p>
                <p className="text-sm font-medium text-[#080808]">{SALON_INFO.address}</p>
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#5A5854] mb-1">
                  Direct Line
                </p>
                <a
                  href={SALON_INFO.phoneHref}
                  className="text-sm font-semibold text-[#080808] tabular-nums hover:opacity-70"
                >
                  {SALON_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Contrast Band */}
      <section className="bg-[#F5F2ED] border-y border-[#E2DFDA] py-16 md:py-24">
        <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-5">
            <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold">
              Our Craft Philosophy
            </p>
            <h2 className="editorial-headline text-3xl sm:text-5xl font-bold uppercase text-[#080808]">
              EVERY TEXTURE, EVERY TONE, TREATED WITH INTENTION.
            </h2>
            <p className="text-base text-[#5A5854] leading-relaxed">
              Our team brings specialized expertise across natural curls, silk presses, protective
              braids, corrective skincare, and precision barbering. Clean tools, thoughtful timing,
              and respectful service form the foundation of every visit.
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="aspect-[4/3] overflow-hidden bg-[#EAE5DC]">
              <MediaImage
                src={SALON_IMAGES.heroPortrait}
                alt="Natural luminous skin and hair beauty portrait"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="aspect-[4/3] overflow-hidden bg-[#EAE5DC]">
              <MediaImage
                src={SALON_IMAGES.groomingStyling}
                alt="Precision stylist detailing in sunlit studio"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Pillars */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-20 md:py-28">
        <h2 className="editorial-headline text-3xl sm:text-5xl font-bold uppercase text-[#080808] mb-12">
          OUR FIVE COMMITMENTS
        </h2>
        <div className="border-t border-[#080808]">
          {WHY_CHOOSE_US.map((item) => (
            <div
              key={item.number}
              className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 py-7 border-b border-[#E2DFDA] items-baseline"
            >
              <div className="md:col-span-2 font-display text-xl font-bold tabular-nums">
                {item.number}
              </div>
              <div className="md:col-span-4 font-display text-xl font-semibold uppercase">
                {item.title}
              </div>
              <div className="md:col-span-6 text-sm sm:text-base text-[#5A5854] leading-relaxed">
                {item.description}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center gap-4">
          <Link
            to="/book-appointment"
            className="inline-flex items-center gap-2 px-8 py-4 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors"
          >
            <span>Book Your Visit</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
          <Link
            to="/services"
            className="px-8 py-4 border border-[#080808] text-xs uppercase tracking-[0.14em] font-semibold text-[#080808] hover:bg-[#F5F2ED] transition-colors"
          >
            View All Services
          </Link>
        </div>
      </section>
    </div>
  );
}
