import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Clock, Star, X } from 'lucide-react';
import MediaImage from './MediaImage';

export default function ServiceDetailModal({ service, onClose }) {
  const navigate = useNavigate();

  useEffect(() => {
    if (!service) return;
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  const handleBookNow = () => {
    onClose();
    navigate(`/book-appointment?service=${encodeURIComponent(service.name)}`);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="service-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 backdrop-blur-sm p-4 sm:p-6 overflow-y-auto"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-white text-[#080808] border border-[#080808] grid grid-cols-1 md:grid-cols-12 overflow-hidden max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close service details"
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center bg-white text-[#080808] border border-[#E2DFDA] hover:border-[#080808] transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Stacked Treatment Photographs */}
        <div className="md:col-span-5 grid grid-cols-2 md:grid-cols-1 gap-3 p-4 sm:p-6 bg-[#F5F2ED]">
          {service.images.slice(0, 2).map((img, idx) => (
            <div key={idx} className="aspect-[4/3] overflow-hidden bg-[#EAE5DC]">
              <MediaImage
                src={img}
                alt={`${service.name} view ${idx + 1}`}
                className="w-full h-full object-cover"
              />
            </div>
          ))}
        </div>

        {/* Right Column: Service Details matching Reference Frame 00:15 */}
        <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            {/* Rating row */}
            <div className="flex items-center gap-2 text-xs font-medium text-[#080808] tabular-nums">
              <div className="flex items-center gap-0.5" aria-hidden="true">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-[#080808] text-[#080808]" />
                ))}
              </div>
              <span>{service.rating}</span>
            </div>

            <div className="space-y-2">
              <h2
                id="service-modal-title"
                className="editorial-subhead text-2xl sm:text-3xl font-bold uppercase text-[#080808] pr-10"
              >
                {service.name}
              </h2>
              <div className="flex items-center gap-4 text-sm font-semibold text-[#080808] tabular-nums">
                <span>{service.price}</span>
                <span className="inline-flex items-center gap-1.5 text-[#5A5854] font-normal">
                  <Clock className="w-4 h-4" />
                  {service.duration}
                </span>
              </div>
            </div>

            <p className="text-sm text-[#5A5854] leading-relaxed">{service.shortDesc}</p>

            <div className="space-y-1.5 pt-2 border-t border-[#E2DFDA]">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#080808]">
                IDEAL FOR:
              </h3>
              <p className="text-sm text-[#5A5854] leading-relaxed">{service.idealFor}</p>
            </div>

            <div className="space-y-3 pt-2 border-t border-[#E2DFDA]">
              <h3 className="text-xs font-bold uppercase tracking-[0.12em] text-[#080808]">
                WHAT&apos;S INVOLVED:
              </h3>
              <ul className="space-y-2.5">
                {service.whatsInvolved.map((step, index) => (
                  <li key={index} className="text-sm leading-relaxed">
                    <span className="font-semibold text-[#080808]">• {step.title}: </span>
                    <span className="text-[#5A5854]">{step.detail}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={handleBookNow}
              className="px-7 py-3.5 bg-[#080808] text-white text-xs uppercase tracking-[0.14em] font-semibold hover:bg-[#2A2927] transition-colors whitespace-nowrap"
            >
              Book Now
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-3.5 border border-[#E2DFDA] text-[#080808] text-xs uppercase tracking-[0.14em] font-semibold hover:border-[#080808] transition-colors whitespace-nowrap"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
