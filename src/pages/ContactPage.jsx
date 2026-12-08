import { MapPin, MessageCircle, Phone, Clock, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SALON_INFO, buildWhatsAppDirectUrl } from '../data/salonData';

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppDirectUrl();

  return (
    <div className="bg-white text-[#080808] pt-24 md:pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <section className="pb-16 border-b border-[#E2DFDA] space-y-5">
          <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold">
            Contact &amp; Location
          </p>
          <h1 className="editorial-headline text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-[#080808] max-w-4xl">
            VISIT ONE-100 IN IBEJU LEKKI.
          </h1>
          <p className="text-base text-[#5A5854] max-w-2xl leading-relaxed">
            Reach our reception desk directly by phone or WhatsApp for appointments, bridal beauty
            inquiries, or treatment advice.
          </p>
        </section>

        {/* Contact Details + Map */}
        <section className="pt-16 grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          <div className="lg:col-span-5 space-y-10">
            <div className="space-y-3 pb-8 border-b border-[#E2DFDA]">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5A5854] font-semibold">
                <MapPin className="w-4 h-4 text-[#080808]" />
                <span>Salon Address</span>
              </div>
              <p className="font-display text-xl sm:text-2xl font-bold uppercase text-[#080808]">
                {SALON_INFO.name}
              </p>
              <p className="text-base text-[#5A5854] leading-relaxed">{SALON_INFO.address}</p>
              <a
                href={SALON_INFO.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link text-xs uppercase tracking-[0.14em] font-semibold text-[#080808] pt-1"
              >
                Get Directions on Google Maps
              </a>
            </div>

            <div className="space-y-3 pb-8 border-b border-[#E2DFDA]">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5A5854] font-semibold">
                <Phone className="w-4 h-4 text-[#080808]" />
                <span>Phone &amp; WhatsApp</span>
              </div>
              <a
                href={SALON_INFO.phoneHref}
                className="block font-display text-2xl sm:text-3xl font-bold text-[#080808] hover:opacity-70 transition-opacity tabular-nums"
              >
                {SALON_INFO.phoneDisplay}
              </a>
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors"
                >
                  <Phone className="w-4 h-4" />
                  <span>Call Now</span>
                </a>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-6 py-3.5 border border-[#080808] text-[#080808] text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#F5F2ED] transition-colors"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-[#5A5854] font-semibold">
                <Clock className="w-4 h-4 text-[#080808]" />
                <span>Opening Hours</span>
              </div>
              <div className="space-y-2 text-sm sm:text-base">
                {SALON_INFO.hours.map((item) => (
                  <div
                    key={item.days}
                    className="flex items-center justify-between py-2 border-b border-[#E2DFDA] tabular-nums"
                  >
                    <span className="text-[#5A5854]">{item.days}</span>
                    <span className="font-semibold text-[#080808]">{item.time}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col justify-between gap-8">
            <div className="flex-1 min-h-[420px] border border-[#080808] bg-[#F5F2ED] overflow-hidden">
              <iframe
                title="ONE-100 CUT AND BEAUTY SALON Google Map"
                src={SALON_INFO.mapEmbedUrl}
                className="w-full h-full min-h-[420px] border-0 grayscale contrast-110"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

            <div className="p-6 sm:p-8 bg-[#F5F2ED] border border-[#E2DFDA] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-xl font-bold uppercase text-[#080808]">
                  READY TO RESERVE YOUR TIME?
                </h2>
                <p className="text-sm text-[#5A5854]">
                  Schedule online in seconds with instant WhatsApp confirmation.
                </p>
              </div>
              <Link
                to="/book-appointment"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors whitespace-nowrap shrink-0"
              >
                <span>Book Appointment</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
