import React, { useState, useEffect } from "react";
import { ChevronRight, Sparkles, MapPin, Clock } from "lucide-react";
import { CoverflowCarousel, CoverflowSlide } from "@/components/ui/coverflow-carousel";
import { TOURS_DATA, syncToursDataFromApi, TourPackage } from "../data/toursData";
import { fetchToursApi, getImageUrl } from "../services/apiService";

export interface Carousel3Dv2Props {
  onOpenBooking?: (tourData?: any) => void;
  onOpenConsultation?: (tab?: 'consultation' | 'custom_tour', tourOrDest?: any) => void;
  onNavigate?: (path: string) => void;
}

export default function Carousel3Dv2({ onOpenBooking, onOpenConsultation, onNavigate }: Carousel3Dv2Props) {
  const [tours, setTours] = useState<TourPackage[]>(TOURS_DATA);
  const [activeTourIndex, setActiveTourIndex] = useState<number>(0);

  useEffect(() => {
    fetchToursApi().then((data) => {
      if (Array.isArray(data) && data.length > 0) {
        setTours([...data]);
      }
    });

    const handleUpdate = (e: any) => {
      if (Array.isArray(e.detail)) {
        setTours([...e.detail]);
      }
    };
    window.addEventListener('tours-data-updated', handleUpdate);
    return () => window.removeEventListener('tours-data-updated', handleUpdate);
  }, []);

  // Helper to format category tags cleanly in English
  const formatCategoryTag = (cat?: string) => {
    if (!cat) return 'SIGNATURE';
    const lower = cat.toLowerCase();
    if (lower.includes('doc-quyen') || lower.includes('docquyen') || lower.includes('exclusive')) {
      return 'SIGNATURE';
    }
    if (lower.includes('nature') || lower.includes('thien-nhien')) return 'NATURE';
    if (lower.includes('heritage') || lower.includes('di-san')) return 'HERITAGE';
    if (lower.includes('luxury') || lower.includes('cao-cap')) return 'LUXURY';
    if (lower.includes('wellness') || lower.includes('healing') || lower.includes('chua-lanh')) return 'WELLNESS';
    return cat.toUpperCase();
  };

  // Tours assigned to "Signatures 4U" or with isExclusive = true appear here.
  const carouselTours = tours.filter((tour) =>
    (tour.isAdminApproved !== false && (tour as any).isAdminAprove !== false) &&
    ((Array.isArray(tour.categories) && tour.categories.includes('doc-quyen')) ||
    tour.isExclusive === true)
  );

  const slides: CoverflowSlide[] = carouselTours.map((tour) => {
    let cleanHero = tour.heroImage;
    if (!cleanHero || cleanHero.includes('photo-1540555700478-4be289fbecef')) {
      cleanHero = 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=1600&auto=format&fit=crop&q=85';
    }

    return {
      src: getImageUrl(cleanHero),
      alt: tour.title,
      title: tour.title,
      subtitle: `${tour.city.toUpperCase()} • ${formatCategoryTag((tour.categories && tour.categories[0]) || tour.category)}`,
      badge: 'Signature 4U',
      isExclusive: true,
      meta: [
        { label: "Duration", value: tour.duration || "3 Days 2 Nights" },
        { label: "All-in Price", value: `${tour.price ? tour.price.toLocaleString("en-US") : "3,450,000"} VND` },
        { label: "Transport", value: tour.transportation || "VIP Limousine 4U" },
      ],
      onClick: () => {
        if (onNavigate) {
          onNavigate(`/sanpham/${tour.slug}`);
        }
      },
    };
  });

  const activeTour = carouselTours[activeTourIndex] || carouselTours[0];

  return (
    <div className="w-full bg-transparent text-[#111111]">
      {/* 3D Coverflow Carousel Component */}
      <div className="my-2">
        <CoverflowCarousel
          slides={slides}
          rotate={32}
          depth={0.55}
          perspective={2.6}
          cardWidth="clamp(220px, 25vw, 330px)"
          gap={0.06}
          loop={true}
          showCaption={false}
          showNavigation={true}
          showPagination={true}
          onSelectSlide={(index) => setActiveTourIndex(index)}
        />
      </div>

      {/* Active Selected Tour Details Card */}
      {activeTour && (
        <div
          style={{
            margin: '20px auto 0',
            background: 'transparent',
            padding: '12px 16px',
            border: 'none',
            boxShadow: 'none',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '20px',
            flexWrap: 'wrap'
          }}
        >
          <div style={{ flex: 1, minWidth: '260px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px', flexWrap: 'wrap' }}>
              <span style={{ background: 'rgba(82, 12, 117, 0.12)', color: '#520c75', fontSize: '11px', fontWeight: 800, padding: '3px 12px', borderRadius: '999px', textTransform: 'uppercase' }}>
                {activeTour.category || "Tour"}
              </span>
              <span style={{ fontSize: '12px', color: '#5a4b63', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <MapPin size={14} color="#520c75" /> {activeTour.city}
              </span>
              <span style={{ fontSize: '12px', color: '#5a4b63', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '4px' }}>
                <Clock size={14} color="#520c75" /> {activeTour.duration}
              </span>
            </div>

            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#111111', margin: '0 0 4px 0', lineHeight: 1.3 }}>
              {activeTour.title}
            </h3>

            <p style={{ fontSize: '0.85rem', color: '#5a4b63', margin: 0, overflow: 'hidden', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical' }}>
              {activeTour.subtitle || activeTour.highlights?.[0] || "A bespoke journey crafted to surprise and delight."}
            </p>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
            <div style={{ textAlign: 'right' }}>
              <div style={{ fontSize: '11px', color: '#64748b', textTransform: 'uppercase', fontWeight: 700 }}>Starting from</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#561269' }}>
                {activeTour.price ? activeTour.price.toLocaleString("en-US") : "3,450,000"} VND
              </div>
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
              <button
                type="button"
                onClick={() => {
                  if (onNavigate) {
                    onNavigate(`/sanpham/${activeTour.slug}`);
                  }
                }}
                style={{
                  padding: '9px 18px',
                  borderRadius: '15px',
                  background: '#ffffff',
                  color: '#520c75',
                  fontSize: '13px',
                  fontWeight: 700,
                  border: '1px solid rgba(82, 12, 117, 0.25)',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap'
                }}
              >
                View Details
              </button>

              <button
                type="button"
                onClick={() => {
                  if (onOpenConsultation) {
                    onOpenConsultation('consultation', activeTour.title || activeTour.city);
                  } else if (onOpenBooking) {
                    onOpenBooking({
                      title: activeTour.title,
                      price: activeTour.price,
                      city: activeTour.city,
                      duration: activeTour.duration,
                    });
                  }
                }}
                style={{
                  padding: '9px 20px',
                  borderRadius: '15px',
                  background: '#561269',
                  color: '#ffffff',
                  fontSize: '13px',
                  fontWeight: 800,
                  border: 'none',
                  cursor: 'pointer',
                  whiteSpace: 'nowrap',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '4px',
                  boxShadow: '0 4px 14px rgba(86, 18, 105, 0.28)'
                }}
              >
                Get Consultation <ChevronRight size={16} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
