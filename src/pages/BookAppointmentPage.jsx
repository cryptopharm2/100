import { useSearchParams, Link } from 'react-router-dom';
import BookingFormSection from '../components/BookingFormSection';
import { SALON_INFO } from '../data/salonData';

export default function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const preselectedService = searchParams.get('service') || '';

  return (
    <div className="bg-white text-[#080808] pt-24 md:pt-32">
      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 pb-12 md:pb-16">
        <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold mb-4">
          Studio Reservations
        </p>
        <h1 className="editorial-headline text-4xl sm:text-6xl lg:text-7xl font-bold uppercase text-[#080808] max-w-4xl">
          RESERVE YOUR RITUAL
        </h1>
      </section>

      <BookingFormSection preselectedService={preselectedService} />

      <section className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-[#E2DFDA] pt-10">
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold uppercase">01. Consultation First</h3>
            <p className="text-sm text-[#5A5854] leading-relaxed">
              Every service starts with a brief texture or skin assessment so our specialists tailor
              products to your exact needs.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold uppercase">02. Arrival &amp; Timing</h3>
            <p className="text-sm text-[#5A5854] leading-relaxed">
              We kindly encourage arriving 10 minutes early at {SALON_INFO.address} so you can
              settle in calmly.
            </p>
          </div>
          <div className="space-y-2">
            <h3 className="font-display text-lg font-bold uppercase">03. Flexible Rescheduling</h3>
            <p className="text-sm text-[#5A5854] leading-relaxed">
              Plans changed? Call{' '}
              <a href={SALON_INFO.phoneHref} className="underline text-[#080808] font-medium">
                {SALON_INFO.phoneDisplay}
              </a>{' '}
              or explore our{' '}
              <Link to="/services" className="underline text-[#080808] font-medium">
                service menu
              </Link>
              .
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
