import React from 'react';
import Carousel3Dv2 from './Carousel3Dv2';
import ScrollReveal from './ScrollReveal';

export interface AudienceBentoProps {
  onOpenBooking?: (tourData?: any) => void;
  onOpenConsultation?: (tab?: 'consultation' | 'custom_tour', destination?: string) => void;
  onNavigate?: (path: string) => void;
}

export default function AudienceBento({ onOpenBooking, onOpenConsultation, onNavigate }: AudienceBentoProps) {
  return (
    <section className="audience-section" style={{ background: '#f7f4fa', overflow: 'hidden', position: 'relative', zIndex: 5, padding: '90px 0 100px 0' }} id="audience">
      <div className="apple-container">

        {/* HEADING BLOCK */}
        <ScrollReveal>
          <div className="audience-heading-block" style={{ textAlign: 'center', marginBottom: '32px' }}>
            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                padding: '6px 16px',
                borderRadius: '99px',
                background: 'rgba(82, 12, 117, 0.1)',
                color: '#520c75',
                fontSize: '12px',
                fontWeight: 700,
                letterSpacing: '0.12em',
                textTransform: 'uppercase',
                marginBottom: '14px'
              }}
            >
              ✦ SIGNATURES 4U
            </div>
            <h2 className="apple-section-title" style={{ color: '#111111' }}>
              Signature <span style={{ color: '#520c75' }}>4U Tours</span>
            </h2>

            <p className="apple-subtitle" style={{ maxWidth: '640px', margin: '10px auto 0', fontSize: '1.05rem', color: '#5a4b63' }}>
              Curated private and small-group journeys across Vietnam, crafted to surprise &amp; delight with authentic culture and effortless comfort.
            </p>
          </div>
        </ScrollReveal>

      </div>

      {/* NEW 3D CAROUSEL COMPONENT — FULL SCREEN WIDTH */}
      <ScrollReveal delay={150}>
        <div style={{ width: '100%', overflow: 'hidden' }}>
          <Carousel3Dv2 onOpenBooking={onOpenBooking} onOpenConsultation={onOpenConsultation} onNavigate={onNavigate} />
        </div>
      </ScrollReveal>

      {/* EXPLORE MORE BUTTON */}
      <ScrollReveal delay={200}>
        <div style={{ textAlign: 'center', marginTop: '48px' }}>
          <button
            onClick={() => {
              if (onNavigate) onNavigate('/retreat/docquyen');
            }}
            style={{
              padding: '14px 34px',
              borderRadius: '15px',
              border: '1.5px solid #561269',
              background: '#561269',
              color: '#ffffff',
              fontWeight: 700,
              fontSize: '14px',
              letterSpacing: '0.04em',
              cursor: 'pointer',
              transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px'
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.background = '#204406';
              e.currentTarget.style.borderColor = '#204406';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'scale(1.04)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.background = '#561269';
              e.currentTarget.style.borderColor = '#561269';
              e.currentTarget.style.color = '#ffffff';
              e.currentTarget.style.transform = 'scale(1)';
            }}
          >
            <span>Discover More Signature Tours</span>
          </button>
        </div>
      </ScrollReveal>
    </section>
  );
}
