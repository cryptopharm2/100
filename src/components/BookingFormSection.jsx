import { useEffect, useState } from 'react';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
import {
  SALON_INFO,
  SERVICES_LIST,
  buildWhatsAppBookingUrl,
  buildWhatsAppDirectUrl,
} from '../data/salonData';

const TIME_SLOTS = [
  '9:00 AM',
  '10:30 AM',
  '12:00 PM',
  '1:30 PM',
  '3:00 PM',
  '4:30 PM',
  '6:00 PM',
];

export default function BookingFormSection({ preselectedService = '' }) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    service: preselectedService || SERVICES_LIST[0].name,
    date: '',
    time: '12:00 PM',
    message: '',
  });
  const [error, setError] = useState('');
  const [submittedUrl, setSubmittedUrl] = useState('');

  useEffect(() => {
    if (preselectedService) {
      setFormData((prev) => ({ ...prev, service: preselectedService }));
    }
  }, [preselectedService]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!formData.phone.trim() || formData.phone.trim().length < 7) {
      setError('Please enter a valid phone number so we can confirm your slot.');
      return;
    }
    if (!formData.date) {
      setError('Please choose your preferred appointment date.');
      return;
    }

    const url = buildWhatsAppBookingUrl(formData);
    setSubmittedUrl(url);

    // Open WhatsApp cleanly via anchor link trigger (avoids iframe popup issues where possible)
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const minDate = new Date().toISOString().split('T')[0];

  return (
    <section id="booking" className="bg-[#F5F2ED] border-y border-[#E2DFDA] py-20 md:py-28">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <div className="lg:col-span-5 space-y-6">
            <p className="text-xs uppercase tracking-[0.18em] text-[#5A5854] font-semibold">
              Reservations &amp; Concierge
            </p>
            <h2 className="editorial-headline text-4xl sm:text-5xl lg:text-6xl font-bold uppercase text-[#080808]">
              YOUR BEAUTY EXPERIENCE STARTS HERE.
            </h2>
            <p className="text-base text-[#5A5854] leading-relaxed max-w-md">
              Select your preferred treatment and time below. Your request opens directly in
              WhatsApp with our Ibeju Lekki reception desk for instant confirmation.
            </p>

            <div className="pt-6 border-t border-[#D8D3CA] space-y-4 text-sm">
              <div>
                <p className="text-xs uppercase tracking-[0.14em] text-[#5A5854] mb-1">
                  Studio Hours
                </p>
                {SALON_INFO.hours.map((row) => (
                  <p key={row.days} className="text-[#080808] font-medium tabular-nums">
                    {row.days}: {row.time}
                  </p>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={SALON_INFO.phoneHref}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#080808] hover:opacity-70 transition-opacity tabular-nums"
                >
                  <Phone className="w-4 h-4" />
                  <span>{SALON_INFO.phoneDisplay}</span>
                </a>
                <a
                  href={buildWhatsAppDirectUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#080808] underline underline-offset-4 hover:opacity-70 transition-opacity"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Direct WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7 bg-white border border-[#080808] p-6 sm:p-10">
            {submittedUrl ? (
              <div className="space-y-6 py-4">
                <div className="flex items-start gap-3 text-[#080808]">
                  <CheckCircle2 className="w-6 h-6 shrink-0 mt-0.5" />
                  <div className="space-y-2">
                    <h3 className="font-display text-2xl font-bold uppercase tracking-tight">
                      Appointment Request Ready
                    </h3>
                    <p className="text-sm text-[#5A5854] leading-relaxed">
                      We have prepared your booking message for{' '}
                      <strong className="text-[#080808]">{formData.service}</strong> on{' '}
                      <strong className="text-[#080808]">{formData.date}</strong> at{' '}
                      <strong className="text-[#080808]">{formData.time}</strong>. If WhatsApp did
                      not open automatically, use the button below.
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-7 py-3.5 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp (0814 307 4925)</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedUrl('')}
                    className="px-6 py-3.5 border border-[#E2DFDA] text-[#080808] text-xs uppercase tracking-[0.14em] font-semibold hover:border-[#080808] transition-colors"
                  >
                    Modify Request
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                {error && (
                  <div
                    role="alert"
                    className="p-4 border border-[#080808] bg-[#F5F2ED] text-sm font-medium text-[#080808]"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#080808] mb-2"
                    >
                      Customer Name *
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="e.g. Amaka Okafor"
                      className="w-full px-4 py-3 bg-white border border-[#D5D1CA] focus:border-[#080808] focus:outline-none text-sm text-[#080808]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#080808] mb-2"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="e.g. 0803 123 4567"
                      className="w-full px-4 py-3 bg-white border border-[#D5D1CA] focus:border-[#080808] focus:outline-none text-sm text-[#080808] tabular-nums"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-service"
                    className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#080808] mb-2"
                  >
                    Service Selection *
                  </label>
                  <select
                    id="booking-service"
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-white border border-[#D5D1CA] focus:border-[#080808] focus:outline-none text-sm text-[#080808]"
                  >
                    {SERVICES_LIST.map((srv) => (
                      <option key={srv.id} value={srv.name}>
                        {srv.name} — {srv.price} ({srv.duration})
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#080808] mb-2"
                    >
                      Preferred Date *
                    </label>
                    <input
                      id="booking-date"
                      name="date"
                      type="date"
                      min={minDate}
                      required
                      value={formData.date}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-[#D5D1CA] focus:border-[#080808] focus:outline-none text-sm text-[#080808] tabular-nums"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="booking-time"
                      className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#080808] mb-2"
                    >
                      Preferred Time *
                    </label>
                    <select
                      id="booking-time"
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-white border border-[#D5D1CA] focus:border-[#080808] focus:outline-none text-sm text-[#080808] tabular-nums"
                    >
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs uppercase tracking-[0.12em] font-semibold text-[#080808] mb-2"
                  >
                    Additional Message (Optional)
                  </label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Share hair texture notes, skin sensitivities, or preferred stylist..."
                    className="w-full px-4 py-3 bg-white border border-[#D5D1CA] focus:border-[#080808] focus:outline-none text-sm text-[#080808] resize-y"
                  />
                </div>

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors whitespace-nowrap"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Confirm via WhatsApp</span>
                  </button>
                  <span className="text-xs text-[#5A5854]">
                    Instant dispatch to 0814 307 4925
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
