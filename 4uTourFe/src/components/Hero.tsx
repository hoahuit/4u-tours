import React, { useEffect, useState } from 'react';
import { TOURS_DATA, syncToursDataFromApi, TourPackage } from '../data/toursData';
import { fetchToursApi, getImageUrl } from '../services/apiService';
import SmartImage from './ui/SmartImage';

export interface HeroProps {
  onOpenBooking?: () => void;
  onOpenCustomTour?: () => void;
  onNavigate?: (path: string) => void;
}

export default function Hero({ onOpenBooking, onOpenCustomTour, onNavigate }: HeroProps = {}) {
  const [tours, setTours] = useState<TourPackage[]>(TOURS_DATA);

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

  const khoangDungTour = tours.find(
    (t) => String(t.id) === '13' || t.slug?.includes('khoang-dung')
  ) || tours[0];

  const heroImageSrc = khoangDungTour?.heroImage
    ? getImageUrl(khoangDungTour.heroImage)
    : '/images/hero_khoangdung.jpg';

  const heroTargetSlug = khoangDungTour?.slug || 'khoang-dung-chau-doc-3n2d-retreat';

  const handleExploreNow = () => {
    const targetPath = `/tour/${heroTargetSlug}`;
    if (onNavigate) {
      onNavigate(targetPath);
    } else {
      window.location.href = targetPath;
    }
  };

  return (
    <section
      style={{
        padding: 0,
        margin: 0,
        width: '100%',
        position: 'relative',
        overflow: 'hidden',
        background: '#1a0a24'
      }}
    >
      {/* ── MAIN HERO WRAPPER ── */}
      <div
        className="tile-wrapper theme-dark"
        style={{
          position: 'relative',
          minHeight: '100vh',
          width: '100%',
          display: 'flex',
          alignItems: 'flex-end',
          color: '#ffffff',
          paddingBottom: '96px',
          paddingTop: '120px'
        }}
      >
        {/* ── 4U TOURS HERO BACKGROUND VIDEO ── */}
        <div
          className="tile-image-wrapper"
          style={{
            position: 'absolute',
            inset: 0,
            overflow: 'hidden',
            zIndex: 0,
            background: '#000000'
          }}
        >
          <video
            className="hero-destination-image is-revealed"
            preload="auto"
            playsInline
            autoPlay
            muted
            loop
            poster={heroImageSrc}
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center',
              display: 'block'
            }}
          >
            <source
              src="https://4utours.com/wp-content/uploads/2025/06/4U-Tours-@-Surprise-Delight.mp4"
              type="video/mp4"
            />
          </video>
        </div>

        {/* ── DARK OVERLAY (matches 4utours.com rgba(0,0,0,.5)) ── */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            zIndex: 1,
            background: 'rgba(0, 0, 0, 0.48)',
            pointerEvents: 'none'
          }}
        />

        {/* ── HERO EDITORIAL CONTENT (matches 4utours.com centered messaging) ── */}
        <div
          className="tile-content content-bottom"
          style={{
            position: 'relative',
            zIndex: 2,
            maxWidth: '960px',
            margin: '0 auto 72px auto',
            padding: '0 24px',
            textAlign: 'center',
            background: 'transparent',
            opacity: 1,
            visibility: 'visible'
          }}
        >
          {/* Main Headline (dynamic from active hero tour) */}
          <h1
            style={{
              fontSize: 'clamp(38px, 5.4vw, 68px)',
              fontWeight: 700,
              lineHeight: 1.15,
              letterSpacing: '-0.01em',
              color: '#ffffff',
              margin: '0 0 14px 0',
              fontFamily: "'Source Sans Pro', sans-serif",
              textShadow: '0 2px 18px rgba(0, 0, 0, 0.45)'
            }}
          >
            “{khoangDungTour?.title || 'A Timeless Coastal Journey'}”
          </h1>

          {/* Destination Subtitle (dynamic from active hero tour, matches 4utours.com #FFDE59) */}
          <h3
            style={{
              fontSize: 'clamp(22px, 2.6vw, 32px)',
              fontWeight: 700,
              lineHeight: 1.35,
              color: '#FFDE59',
              margin: '0 0 28px 0',
              fontFamily: "'Source Sans Pro', sans-serif",
              textShadow: '0 2px 12px rgba(0, 0, 0, 0.45)'
            }}
          >
            {khoangDungTour?.city && khoangDungTour?.duration
              ? `${khoangDungTour.city} • ${khoangDungTour.duration}`
              : khoangDungTour?.subtitle || 'Da Nang & Hoi An'}
          </h3>

          {/* Hero CTA: Explore Now (matches 4utours.com pill button styling) */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '14px', alignItems: 'center', justifyContent: 'center' }}>
            <button
              type="button"
              onClick={handleExploreNow}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '8px',
                padding: '10px 32px',
                backgroundColor: '#ffffff',
                color: '#000000',
                border: 'none',
                borderRadius: '15px',
                fontFamily: "'Source Sans Pro', sans-serif",
                fontSize: '22px',
                fontWeight: 700,
                textAlign: 'center',
                cursor: 'pointer',
                boxShadow: '0 2px 10px rgba(0, 0, 0, 0.2)',
                transition: 'all 0.3s ease-in-out',
                transform: 'scale(1)'
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.backgroundColor = '#000000';
                e.currentTarget.style.color = '#ffffff';
                e.currentTarget.style.transform = 'scale(1.05)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.backgroundColor = '#ffffff';
                e.currentTarget.style.color = '#000000';
                e.currentTarget.style.transform = 'scale(1)';
              }}
            >
              Explore Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
