import { useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import ServicesShowcase from '../components/ServicesShowcase';
import ServiceDetailModal from '../components/ServiceDetailModal';
import { SERVICE_CATEGORIES } from '../data/salonData';

export default function ServicesPage() {
  const [searchParams] = useSearchParams();
  const rawCategory = searchParams.get('category') || 'all';
  const validCategory = SERVICE_CATEGORIES.some((c) => c.id === rawCategory)
    ? rawCategory
    : 'all';

  const [selectedService, setSelectedService] = useState(null);

  return (
    <div className="bg-white text-[#080808] pt-24 md:pt-32 pb-24">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <ServicesShowcase
          initialCategory={validCategory}
          onSelectService={setSelectedService}
          showEditorialCells={true}
        />

        {/* Consultation Banner */}
        <div className="mt-20 p-8 sm:p-12 bg-[#F5F2ED] border border-[#080808] flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div className="space-y-2 max-w-xl">
            <p className="text-xs uppercase tracking-[0.16em] text-[#5A5854] font-semibold">
              Need Guidance?
            </p>
            <h2 className="editorial-subhead text-2xl sm:text-3xl font-bold uppercase text-[#080808]">
              NOT SURE WHICH TREATMENT FITS YOUR HAIR OR SKIN?
            </h2>
            <p className="text-sm text-[#5A5854] leading-relaxed">
              Reserve a one-on-one consultation or message our desk directly on WhatsApp for a
              personalized recommendation before you arrive.
            </p>
          </div>
          <Link
            to="/book-appointment"
            className="inline-flex items-center gap-2 px-7 py-4 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Book an Appointment</span>
            <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      <ServiceDetailModal
        service={selectedService}
        onClose={() => setSelectedService(null)}
      />
    </div>
  );
}
