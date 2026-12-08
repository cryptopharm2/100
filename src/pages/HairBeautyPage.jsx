import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Clock } from 'lucide-react';
import { SALON_IMAGES, SERVICES_LIST } from '../data/salonData';
import MediaImage from '../components/MediaImage';
import ServiceDetailModal from '../components/ServiceDetailModal';

const EDITORIAL_CHAPTERS = [
  {
    number: '01.',
    tag: 'Hair & Scalp Health',
    title: 'SILK PRESS, STEAM & PROTECTIVE STYLING',
    copy: 'Healthy hair begins beneath the surface. Every silk press, keratin therapy, and knotless braid installation starts with micro-mist hydration and botanical scalp care so strands stay supple and resilient.',
    image: SALON_IMAGES.hairTreatments,
    categoryId: 'hair-treatments',
  },
  {
    number: '02.',
    tag: 'Luminous Skin',
    title: 'CLINICAL FACIALS & SOFT GLAM ARTISTRY',
    copy: 'Designed for Lagos humidity and sun exposure, our facials combine enzyme resurfacing, lymphatic sculpting, and barrier-repair masks—leaving your complexion calm, clear, and naturally luminous.',
    image: SALON_IMAGES.facialTreatment,
    categoryId: 'beauty-skincare',
  },
  {
    number: '03.',
    tag: 'Architectural Grooming',
    title: 'PRECISION CUTS & HOT-TOWEL RITUALS',
    copy: 'Clean fades, balanced scissor layers, and eucalyptus steam shaves executed with unhurried geometry and soothing post-shave care.',
    image: SALON_IMAGES.groomingStyling,
    categoryId: 'haircuts-grooming',
  },
];

export default function HairBeautyPage() {
  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="bg-white text-[#080808] pt-24 md:pt-32">
      {/* Editorial Intro */}
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-16 md:pb-24 border-b border-[#E2DFDA]">
        <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold mb-4">
          Hair &amp; Beauty Journal
        </p>
        <h1 className="editorial-headline text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-[#080808] max-w-5xl">
          CURATED RITUALS FOR HAIR, SKIN &amp; GROOMING.
        </h1>
        <p className="mt-6 text-base text-[#5A5854] max-w-2xl leading-relaxed">
          Explore our signature disciplines in depth. Select any featured ritual below to inspect
          what is included or reserve your session directly.
        </p>
      </section>

      {/* Three Editorial Discipline Chapters */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 divide-y divide-[#E2DFDA]">
        {EDITORIAL_CHAPTERS.map((chapter) => {
          const featured = SERVICES_LIST.filter((s) => s.category === chapter.categoryId).slice(
            0,
            3
          );

          return (
            <section key={chapter.number} className="py-16 md:py-24">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
                <div className="lg:col-span-5 aspect-[4/3] lg:aspect-auto overflow-hidden bg-[#EAE5DC]">
                  <MediaImage
                    src={chapter.image}
                    alt={chapter.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-xs uppercase tracking-[0.16em] text-[#5A5854] font-semibold">
                      <span className="tabular-nums">{chapter.number}</span>
                      <span aria-hidden="true">/</span>
                      <span>{chapter.tag}</span>
                    </div>
                    <h2 className="editorial-subhead text-3xl sm:text-4xl font-bold uppercase text-[#080808]">
                      {chapter.title}
                    </h2>
                    <p className="text-sm sm:text-base text-[#5A5854] leading-relaxed max-w-2xl">
                      {chapter.copy}
                    </p>
                  </div>

                  {/* Highlighted Treatments in Discipline */}
                  <div className="border-t border-[#080808]">
                    {featured.map((srv) => (
                      <div
                        key={srv.id}
                        className="py-4 border-b border-[#E2DFDA] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                      >
                        <div className="space-y-0.5">
                          <h3 className="font-display text-base font-bold uppercase text-[#080808]">
                            {srv.name}
                          </h3>
                          <p className="text-xs text-[#5A5854]">{srv.shortDesc}</p>
                        </div>

                        <div className="flex items-center gap-5 shrink-0">
                          <span className="text-xs text-[#5A5854] inline-flex items-center gap-1 tabular-nums">
                            <Clock className="w-3.5 h-3.5" />
                            {srv.duration}
                          </span>
                          <span className="text-sm font-semibold text-[#080808] tabular-nums">
                            {srv.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => setSelectedService(srv)}
                            className="text-xs font-semibold uppercase tracking-[0.1em] underline underline-offset-4 hover:opacity-70"
                          >
                            Details
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-5 pt-2">
                    <Link
                      to={`/services?category=${chapter.categoryId}`}
                      className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors"
                    >
                      <span>View Full Category</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </Link>
                    <Link
                      to="/book-appointment"
                      className="editorial-link text-xs uppercase tracking-[0.14em] font-semibold text-[#080808]"
                    >
                      Book Session
                    </Link>
                  </div>
                </div>
              </div>
            </section>
          );
        })}
      </div>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
