import React, { useState, useEffect, useMemo } from 'react';
import { Clock, Star, Compass, ChevronDown, CheckCircle, MapPin, ArrowRight, Navigation, ShieldCheck, Tag, Info, UserCheck, Heart, Sparkles } from 'lucide-react';
import { TOURS_DATA, syncToursDataFromApi, TourPackage } from '../data/toursData';
import { MOCK_TOURS } from '../data/mockData';
import { fetchToursApi, getImageUrl } from '../services/apiService';
import { buildPricingInputFromTour, calculateAllPrices } from '../lib/pricingCalculator';
import ScrollExpandMedia from './ui/scroll-expansion-hero';
import ElegantCarousel, { SlideData } from './ui/elegant-carousel';
import Testimonials from './Testimonials';
import PartnerLogos from './PartnerLogos';
import SectionLandingPage from './SectionLandingPage';

export interface ProductDetailProps {
  productSlug?: string;
  customTourData?: TourPackage;
  hideTestimonials?: boolean;
  onBackHome?: () => void;
  onOpenBooking?: (tourData?: any) => void;
}

const parseArrayField = (val: any): string[] => {
  if (!val) return [];
  if (Array.isArray(val)) return val.map(s => String(s || '').trim()).filter(Boolean);
  if (typeof val === 'string') {
    try {
      const parsed = JSON.parse(val);
      if (Array.isArray(parsed)) return parsed.map(s => String(s || '').trim()).filter(Boolean);
    } catch (parseErr) {
      // String is comma-delimited rather than JSON
    }
    return val.split(',').map(s => s.trim()).filter(Boolean);
  }
  return [];
};

const getMapEmbedUrl = (destinationMap?: string, city?: string, country?: string): string => {
  if (destinationMap && destinationMap.trim().length > 0) {
    const trimmed = destinationMap.trim();
    // If user pasted an iframe tag
    if (trimmed.includes('<iframe') && trimmed.includes('src=')) {
      const match = trimmed.match(/src=["']([^"']+)["']/);
      if (match && match[1]) {
        return match[1];
      }
    }
    // If it's already an embed URL or Google Maps URL
    if (trimmed.startsWith('http://') || trimmed.startsWith('https://')) {
      if (trimmed.includes('output=embed') || trimmed.includes('/embed')) {
        return trimmed;
      }
      if (trimmed.includes('google.com/maps')) {
        return trimmed.includes('?') ? `${trimmed}&output=embed` : `${trimmed}?output=embed`;
      }
      return trimmed;
    }
    // If it's a location text / address
    return `https://maps.google.com/maps?q=${encodeURIComponent(trimmed)}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
  }

  // Fallback to city and country
  const locationQuery = [city, country || 'Việt Nam'].filter(Boolean).join(', ');
  return `https://maps.google.com/maps?q=${encodeURIComponent(locationQuery || 'Việt Nam')}&t=&z=14&ie=UTF8&iwloc=&output=embed`;
};

export default function ProductDetail({ productSlug = 'retreat-chua-lanh', customTourData, hideTestimonials = false, onBackHome, onOpenBooking }: ProductDetailProps) {
  const [tours, setTours] = useState<TourPackage[]>(() => (TOURS_DATA.length > 0 ? TOURS_DATA : MOCK_TOURS));
  const [isLoading, setIsLoading] = useState<boolean>(!customTourData);

  useEffect(() => {
    let isMounted = true;
    fetchToursApi()
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          syncToursDataFromApi(data);
          setTours([...data]);
        }
      })
      .catch((err) => {
        console.error('Error loading tours:', err);
      })
      .finally(() => {
        if (isMounted) setIsLoading(false);
      });

    return () => {
      isMounted = false;
    };
  }, []);

  const normalizeSlug = (slug: string) => {
    return slug
      .trim()
      .toLowerCase()
      .split(/[?#]/)[0]
      .replace(/^\/+|\/+$/g, '');
  };

  const normalizedSlug = normalizeSlug(productSlug);

  const tourFound =
    tours.find(t => t.slug === normalizedSlug || t.id === normalizedSlug) ||
    tours.find(t => (t.slug && normalizedSlug && (t.slug.includes(normalizedSlug) || normalizedSlug.includes(t.slug))));

  const product = customTourData || tourFound || null;

  // If data is still loading from API and we don't have customTourData or cached tour, show loading spinner
  if (isLoading && !product) {
    return (
      <div style={{
        minHeight: '80vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#dce7df',
        padding: '60px 20px',
        gap: '18px'
      }}>
        <div style={{
          width: '52px',
          height: '52px',
          borderRadius: '50%',
          border: '4px solid rgba(8, 31, 19, 0.12)',
          borderTopColor: '#081f13',
          animation: 'spin 0.8s linear infinite'
        }} />
        <div style={{ textAlign: 'center' }}>
          <h3 style={{ fontFamily: "'Source Sans Pro', sans-serif", fontSize: '20px', color: '#111111', margin: '0 0 6px 0', fontWeight: 700 }}>
            Loading tour details...
          </h3>
          <p style={{ fontSize: '13px', color: '#4d6453', margin: 0 }}>
            4U Tours • Loading journey details...
          </p>
        </div>
        <style>{`
          @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }
        `}</style>
      </div>
    );
  }

  if (!product) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#dce7df', padding: '60px 20px', textAlign: 'center' }}>
        <div style={{ maxWidth: 480, backgroundColor: '#ffffff', borderRadius: '24px', padding: '36px 28px', boxShadow: '0 8px 30px rgba(8, 31, 19, 0.08)', border: '1px solid rgba(8, 31, 19, 0.08)' }}>
          <h2 style={{ fontFamily: "'Source Sans Pro', sans-serif", fontSize: '22px', color: '#111111', marginBottom: 12 }}>
            Tour Not Found or Unavailable
          </h2>
          <p style={{ fontSize: '13px', color: '#5a4b63', lineHeight: 1.6, marginBottom: 24 }}>
            We could not find tour details for slug: <strong style={{ color: '#520c75' }}>{normalizedSlug}</strong>
          </p>
          {onBackHome && (
            <button
              onClick={onBackHome}
              style={{
                backgroundColor: '#561269',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '10px 24px',
                fontSize: '13px',
                fontWeight: 700,
                cursor: 'pointer',
                transition: 'all 0.2s ease'
              }}
            >
              Back to Home
            </button>
          )}
        </div>
      </div>
    );
  }

  return (
    <ProductDetailView
      product={product}
      productSlug={productSlug}
      normalizedSlug={normalizedSlug}
      hideTestimonials={hideTestimonials}
      onBackHome={onBackHome}
      onOpenBooking={onOpenBooking}
    />
  );
}

interface ProductDetailViewProps {
  product: TourPackage;
  productSlug: string;
  normalizedSlug: string;
  hideTestimonials?: boolean;
  onBackHome?: () => void;
  onOpenBooking?: (tourData?: any) => void;
}

function ProductDetailView({
  product,
  productSlug,
  normalizedSlug,
  hideTestimonials,
  onBackHome,
  onOpenBooking
}: ProductDetailViewProps) {
  const [activeTab, setActiveTab] = useState<string>('Highlight');
  const [selectedDate, setSelectedDate] = useState<string>('');
  const [guests, setGuests] = useState<string>('1 Guest');
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);

  const parsedInclusions = parseArrayField(product.included).filter(s => !s.includes('Ngăn cách dấu phẩy'));
  const primaryCategory = (product.categories && product.categories[0]) || product.category || 'Tour';

  const pageData = {
    slug: product.slug,
    badge1: primaryCategory.toUpperCase(),
    badge2: product.isExclusive ? 'EXCLUSIVE' : (product.isHot ? 'HOT SELECTION' : '5 STAR'),
    title: product.title,
    subtitle: product.subtitle,
    location: product.city,
    heroImage: getImageUrl(product.heroImage),
    duration: product.duration,
    departureDates: product.departureDates || [],
    rating: `${product.rating} / 5.0 (${product.reviewsCount} Reviews)`,
    ratingValue: product.rating,
    type: primaryCategory,
    priceText: `${product.price.toLocaleString('en-US')} VND`,
    originalPriceText: product.originalPrice && product.originalPrice > product.price ? `${product.originalPrice.toLocaleString('en-US')} VND` : undefined,
    priceAdult: product.price,
    childPriceText: product.childPrice && product.childPrice > 0
      ? `${product.childPrice.toLocaleString('en-US')} VND`
      : `${Math.round(product.price * 0.5).toLocaleString('en-US')} VND`,
    infantPriceText: product.infantPrice && product.infantPrice > 0
      ? `${product.infantPrice.toLocaleString('en-US')} VND`
      : `${Math.round(product.price * 0.2).toLocaleString('en-US')} VND`,
    vatPercent: product.vatPercent ?? 8,
    adultNote: product.adultNote || 'Includes VIP Limousine transfer, luxury accommodation, meals & curated experiences',
    childNote: product.childNote || 'Dedicated bed & full children meal package',
    infantNote: product.infantNote || 'Shares room with parents, complimentary sightseeing admission',
    bookingPolicyNotes: product.bookingPolicyNotes || (product.notes && product.notes.length > 0 ? product.notes.join('. ') : 'Free date change once up to 7 days prior to departure. Includes comprehensive travel insurance.'),
    experienceTitle: product.subtitle || `${primaryCategory} Experience in ${product.city}`,
    experiencePara1: product.highlights && product.highlights.length > 0 ? product.highlights.join('. ') : product.subtitle,
    experiencePara2: product.blogStorySnippet || product.subtitle || `A curated ${product.title} journey in ${product.city} with seamless arrangements.`,
    highlights: product.highlights,
    galleryImages: product.gallery.length > 0 ? product.gallery.map(img => getImageUrl(img)) : [getImageUrl(product.heroImage)],
    itinerary: (Array.isArray(product.itinerary) ? product.itinerary : []).map((item: any) => ({
      day: `DAY ${item.day ?? item.dayNumber ?? 1}`,
      title: item.title,
      image: getImageUrl(item.image),
      description: item.description,
      activities: parseArrayField(item.activities),
      transportAndCulinary: parseArrayField(item.transportAndCulinary || item.transport),
      attractions: parseArrayField(item.attractions)
    })),
    inclusions: parsedInclusions.length > 0
      ? parsedInclusions
      : [
        `Luxury accommodation in ${product.city || '5-Star Resort'}`,
        'All curated meals & private VIP transfers',
        'Dedicated local guide & 1:1 travel specialist'
      ],
    mapLocation: product.destinationMap || product.city,
    mapCoords: product.destinationMap || product.city,
    mapEmbedUrl: getMapEmbedUrl(product.destinationMap, product.city, product.country),
    destinationMap: product.destinationMap,
    reviewScore: `${product.rating} / 5.0`,
    reviewCount: product.reviewsCount,
    reviewQuote: product.reviews?.[0]?.comment || product.blogStorySnippet || 'A thoughtfully crafted journey designed to surprise and delight.'
  };

  const tabs = [
    { id: 'Highlight', label: 'HIGHLIGHT' },
    { id: 'Itinerary', label: 'ITINERARY' },
    { id: 'PriceDescription', label: 'PRICE DESCRIPTION' },
    { id: 'MapsArea', label: 'MAPS & AREA' },
  ];

  const accentColors = ['#006d36', '#B08A46', '#2E86AB', '#C4956A', '#4ade80', '#D4A955', '#7A9E7E'];

  const experienceSlides: SlideData[] = useMemo(() => {
    if (Array.isArray(pageData.highlights) && pageData.highlights.length > 0) {
      return pageData.highlights.map((hl, idx) => {
        const image = (pageData.galleryImages && pageData.galleryImages.length > 0)
          ? pageData.galleryImages[idx % pageData.galleryImages.length]
          : pageData.heroImage;
        return {
          title: hl,
          subtitle: pageData.location || 'Trải Nghiệm Độc Bản',
          description: hl,
          accent: accentColors[idx % accentColors.length],
          imageUrl: image,
        };
      });
    }
    return [
      {
        title: pageData.title,
        subtitle: pageData.location || pageData.subtitle,
        description: pageData.experiencePara1 || pageData.subtitle,
        accent: '#006d36',
        imageUrl: pageData.galleryImages?.[0] || pageData.heroImage,
      }
    ];
  }, [pageData]);

  const handleTabClick = (tabId: string) => {
    setActiveTab(tabId);
  };

  // Video or image media sources for hero scroll expansion animation
  const defaultVideos = [
    'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-bamboo-forest-in-japan-41544-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-aerial-shot-of-ocean-waves-clearing-41537-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-fog-over-the-mountains-in-a-valley-41541-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-sun-shining-through-the-trees-in-a-forest-41484-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-waterfalls-in-forest-2213-large.mp4',
    'https://assets.mixkit.co/videos/preview/mixkit-view-of-the-sea-from-the-beach-41434-large.mp4'
  ];
  const videoFallback = defaultVideos[Math.abs(productSlug.length) % defaultVideos.length];
  const mediaSrc = videoFallback;
  const bgImageSrc = pageData.heroImage;

  const isZannierOrYogaTour =
    normalizedSlug.includes('zannier') ||
    normalizedSlug.includes('bai-san-ho') ||
    normalizedSlug.includes('yoga') ||
    product.slug === 'zannier-bai-san-ho-phu-yen-retreat' ||
    (Array.isArray(product.categories) && product.categories.includes('doc-quyen'));

  return (
    <div style={{ background: '#e5efe8', color: '#191c1c', minHeight: '100vh', fontFamily: '"Be Vietnam Pro", "Plus Jakarta Sans", -apple-system, sans-serif' }}>

      {/* ── 1. HERO SECTION WITH SCROLL EXPANSION ANIMATION ── */}
      <ScrollExpandMedia
        mediaType="video"
        mediaSrc={mediaSrc}
        posterSrc={pageData.heroImage}
        bgImageSrc={bgImageSrc}
        title={pageData.title}
        date={pageData.duration}
        scrollToExpand="Scroll down to expand & explore"
        textBlend={false}
      >
        {/* ── SECTION LANDING PAGE SHOWCASE (100% FULL SCREEN EDGE-TO-EDGE) ── */}
        <div style={{ width: '100%', maxWidth: '100%', margin: '0 0 40px 0', padding: 0 }}>
          <SectionLandingPage
            onOpenBooking={() => onOpenBooking ? onOpenBooking(product) : undefined}
            retreatTitle={product.title}
            templateId={(product as any).landingSectionTemplateId || product.yoga3dTemplateId}
            afterBenefitsSlot={
              <div id="product-feature-tabs" style={{ width: '100%', background: '#ffffff', paddingTop: '48px', paddingBottom: '24px' }}>
                {/* Subtitle inside Product Tabs section */}
                <div style={{ maxWidth: '1280px', margin: '0 auto', width: '100%', padding: '0 20px 20px', textAlign: 'center' }}>
                  <p style={{ fontSize: 'clamp(1rem, 2.5vw, 1.25rem)', color: '#111111', fontWeight: '700', maxWidth: '760px', margin: '0 auto 14px', lineHeight: '1.55' }}>
                    {pageData.subtitle}
                  </p>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '18px', fontSize: '0.9rem', color: '#5a4b63', flexWrap: 'wrap', fontWeight: '600' }}>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <MapPin size={16} style={{ color: '#520c75' }} /> {pageData.location}
                    </span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Clock size={16} style={{ color: '#520c75' }} /> {pageData.duration}
                    </span>
                    <span>•</span>
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                      <Star size={16} style={{ color: '#e5a100', fill: '#e5a100' }} /> <strong style={{ color: '#111111' }}>{pageData.ratingValue}</strong>
                    </span>
                  </div>
                </div>

                {/* ── 2. STICKY SUB-NAVIGATION BAR (BORDERED CLICKABLE TABS) ── */}
                <div className="pd-sticky-subnav">
                  <div className="pd-subnav-container">
                    <div className="pd-subnav-tabs">
                      {tabs.map((tab) => {
                        const isActive = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            onClick={() => handleTabClick(tab.id)}
                            style={{
                              border: isActive ? '1.5px solid #561269' : '1.5px solid rgba(82, 12, 117, 0.28)',
                              background: isActive ? '#561269' : '#ffffff',
                              color: isActive ? '#ffde59' : '#520c75',
                              borderRadius: '10px',
                              fontSize: '0.8rem',
                              fontWeight: isActive ? '800' : '700',
                              cursor: 'pointer',
                              letterSpacing: '0.06em',
                              padding: '10px 18px',
                              whiteSpace: 'nowrap',
                              boxShadow: isActive
                                ? '0 4px 12px rgba(86, 18, 105, 0.25)'
                                : '0 1px 4px rgba(0, 0, 0, 0.04)',
                              transition: 'all 0.2s ease',
                            }}
                            onMouseEnter={(e) => {
                              if (!isActive) {
                                e.currentTarget.style.borderColor = '#561269';
                                e.currentTarget.style.background = '#f3ecf7';
                              }
                            }}
                            onMouseLeave={(e) => {
                              if (!isActive) {
                                e.currentTarget.style.borderColor = 'rgba(82, 12, 117, 0.28)';
                                e.currentTarget.style.background = '#ffffff';
                              }
                            }}
                          >
                            {tab.label}
                          </button>
                        );
                      })}
                    </div>

                    <div className="pd-subnav-cta">
                      <div className="pd-subnav-price-box" style={{ textAlign: 'right' }}>
                        <div style={{ fontSize: '0.75rem', color: '#64748b', textTransform: 'uppercase', letterSpacing: '0.04em' }}>All-in Price from</div>
                        <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', justifyContent: 'flex-end' }}>
                          <div style={{ fontSize: '1.1rem', fontWeight: '800', color: '#561269' }}>{pageData.priceText}</div>
                          {pageData.originalPriceText && (
                            <div style={{ fontSize: '0.85rem', color: '#94a3b8', textDecoration: 'line-through' }}>{pageData.originalPriceText}</div>
                          )}
                        </div>
                        <div style={{ fontSize: '0.68rem', color: '#64748b' }}>Taxes excluded</div>
                      </div>
                      <button
                        className="pd-subnav-cta-btn"
                        onClick={() => onOpenBooking && onOpenBooking(product)}
                        style={{
                          background: '#561269',
                          color: '#ffffff',
                          border: '1.5px solid #ffde59',
                          padding: '10px 20px',
                          borderRadius: '15px',
                          fontWeight: '700',
                          fontSize: '0.85rem',
                          cursor: 'pointer',
                          boxShadow: '0 4px 14px rgba(86, 18, 105, 0.25)',
                          transition: 'all 0.2s ease',
                        }}
                      >
                        Book Now
                      </button>
                    </div>
                  </div>
                </div>

                {/* ── 3. MAIN CONTENT BODY (FULL SCREEN FOR ALL TABS) ── */}
                <section className="pd-main-section">
          <div className={activeTab === 'PriceDescription' ? 'pd-price-grid-layout' : 'pd-tab-fullwidth-layout'}>

            {/* TAB CONTENT PANEL */}
            <div style={{ width: '100%' }}>
              {/* TAB 1: TRẢI NGHIỆM ĐỘC BẢN (ELEGANT CAROUSEL & EDITORIAL TEXT WITHOUT BOXED CARD BACKGROUND) */}
              {activeTab === 'Highlight' && (
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px', width: '100%' }}>
                  {/* Elegant Carousel component (Transparent Background) */}
                  <ElegantCarousel slides={experienceSlides} />

                  {/* Editorial Text Section (No white card background, pure typography & clean accents) */}
                  <div className="pd-editorial-wrapper">
                    {/* 4 Core Pillars Highlights */}
                    <div className="pd-highlights-grid">
                      <div className="pd-highlight-item">
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(0, 109, 54, 0.08)', color: '#006d36', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                          <Heart size={20} />
                        </div>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#191c1c', margin: '0 0 6px' }}>Phục hồi thân tâm</h4>
                        <p style={{ fontSize: '0.88rem', color: '#5b6561', margin: 0, lineHeight: 1.6 }}>Liệu trình thiền định & yoga chữa lành chuyên sâu.</p>
                      </div>

                      <div className="pd-highlight-item">
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(176, 138, 70, 0.1)', color: '#B08A46', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                          <ShieldCheck size={20} />
                        </div>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#191c1c', margin: '0 0 6px' }}>Không gian biệt lập</h4>
                        <p style={{ fontSize: '0.88rem', color: '#5b6561', margin: 0, lineHeight: 1.6 }}>Khu nghỉ dưỡng khép kín giữa thiên nhiên nguyên sơ.</p>
                      </div>

                      <div className="pd-highlight-item">
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(46, 134, 171, 0.1)', color: '#2E86AB', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                          <UserCheck size={20} />
                        </div>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#191c1c', margin: '0 0 6px' }}>Hướng dẫn viên 1:1</h4>
                        <p style={{ fontSize: '0.88rem', color: '#5b6561', margin: 0, lineHeight: 1.6 }}>Đội ngũ chuyên gia am hiểu bản địa đồng hành.</p>
                      </div>

                      <div className="pd-highlight-item">
                        <div style={{ width: '40px', height: '40px', borderRadius: '12px', background: 'rgba(0, 109, 54, 0.08)', color: '#006d36', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '14px' }}>
                          <Tag size={20} />
                        </div>
                        <h4 style={{ fontSize: '1.05rem', fontWeight: '800', color: '#191c1c', margin: '0 0 6px' }}>Thực dưỡng bản địa</h4>
                        <p style={{ fontSize: '0.88rem', color: '#5b6561', margin: 0, lineHeight: 1.6 }}>Ẩm thực Farm-to-Table tươi ngon ngập năng lượng.</p>
                      </div>
                    </div>
                  </div>
                </div>
              )}


              {/* TAB 2: LỊCH TRÌNH TRẢI NGHIỆM CHUYÊN SÂU (ROVER PLAN CONCEPT) */}
              {activeTab === 'Itinerary' && (
                <div className="pd-tab-fullwidth-layout">

                  {/* Top Cover & Summary Card (Rover Plan Style) */}
                  <div className="pd-itinerary-hero-card">
                    {/* Left Cover Image */}
                    <div className="pd-itinerary-hero-image-box">
                      <img
                        src={pageData.heroImage}
                        alt={pageData.title}
                        onError={(e) => {
                          (e.currentTarget as HTMLImageElement).src = 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80';
                        }}
                      />
                    </div>

                    {/* Right Summary Info */}
                    <div className="pd-itinerary-hero-info">
                      <div className="pd-itinerary-badges">
                        <span className="pd-itinerary-badge">
                          🌙 {pageData.duration}
                        </span>
                        <span className="pd-itinerary-badge">
                          🎯 {pageData.location}
                        </span>
                      </div>

                      <h2 className="pd-itinerary-hero-title">
                        {pageData.title}
                      </h2>

                      <p className="pd-itinerary-hero-subtitle">
                        <strong>Lộ trình:</strong> {pageData.location} — {pageData.subtitle}
                      </p>

                      <div className="pd-itinerary-expert-box">
                        <img
                          src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=120&auto=format&fit=crop"
                          alt="Planner"
                          className="pd-itinerary-expert-avatar"
                        />
                        <div>
                          <div className="pd-itinerary-expert-name">Chuyên Gia 4U Retreat</div>
                          <div className="pd-itinerary-expert-desc">Đã đồng hành 180+ chuyến đi thành công</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Main Two-Column Days Navigation & Content Panel */}
                  <div className="pd-itinerary-layout">

                    {/* Left Days Sidebar / Mobile Horizontal Tabs */}
                    <div className="pd-itinerary-nav">
                      <div className="pd-itinerary-nav-label">
                        Days
                      </div>

                      {pageData.itinerary?.map((item: any, idx: number) => {
                        const isActive = selectedDayIndex === idx;
                        return (
                          <button
                            key={idx}
                            onClick={() => setSelectedDayIndex(idx)}
                            className={`pd-itinerary-day-btn ${isActive ? 'active' : ''}`}
                          >
                            Ngày {idx + 1}
                          </button>
                        );
                      })}

                      {/* Tips Tab */}
                      <button
                        onClick={() => setSelectedDayIndex(pageData.itinerary ? pageData.itinerary.length : 99)}
                        className={`pd-itinerary-day-btn ${selectedDayIndex === (pageData.itinerary ? pageData.itinerary.length : 99) ? 'active' : ''}`}
                      >
                        Lưu Ý & Mẹo
                      </button>
                    </div>

                    {/* Right Content Panel for Selected Day */}
                    <div className="pd-itinerary-content-panel">
                      {selectedDayIndex < (pageData.itinerary ? pageData.itinerary.length : 0) ? (
                        (() => {
                          const currentDay = pageData.itinerary[selectedDayIndex];
                          const rawImages = (currentDay.image && currentDay.image.trim().length > 0 && currentDay.image !== '--'
                            ? [currentDay.image]
                            : (Array.isArray((currentDay as any).images) && (currentDay as any).images.length > 0
                              ? (currentDay as any).images
                              : (pageData.galleryImages && pageData.galleryImages[selectedDayIndex]
                                ? [pageData.galleryImages[selectedDayIndex]]
                                : (pageData.heroImage ? [pageData.heroImage] : []))));

                          const dayMoments = rawImages
                            .map((img: string) => {
                              if (!img || typeof img !== 'string' || !img.trim() || img.trim() === '--') return '';
                              const trimmed = img.trim();
                              return (trimmed.startsWith('http://') || trimmed.startsWith('https://') || trimmed.startsWith('/api-proxy'))
                                ? trimmed
                                : getImageUrl(trimmed);
                            })
                            .filter((img: string) => img && img.trim().length > 0);

                          return (
                            <div>
                              {/* Day Title */}
                              <h3 className="pd-itinerary-day-title">
                                {currentDay.title || `Ngày ${selectedDayIndex + 1}`}
                              </h3>

                              {/* Day Overview Paragraph */}
                              <div className="pd-itinerary-day-desc">
                                {currentDay.description && (
                                  <p style={{ margin: '0 0 18px 0' }}>
                                    {currentDay.description}
                                  </p>
                                )}
                                {currentDay.activities && currentDay.activities.length > 0 && (
                                  currentDay.activities.map((activity: string, activityIdx: number) => (
                                    <p key={activityIdx} style={{ margin: '0 0 12px 0' }}>
                                      • {activity}
                                    </p>
                                  ))
                                )}
                              </div>

                              {/* Moments Section - Only shown when images exist */}
                              {dayMoments.length > 0 && (
                                <div style={{ marginBottom: '32px' }}>
                                  <h4 className="pd-itinerary-section-heading">
                                    Khoảnh Khắc Trong Ngày
                                  </h4>
                                  <div className="pd-itinerary-moments-grid">
                                    {dayMoments.slice(0, 6).map((imgUrl: string, imgIdx: number) => (
                                      <div key={imgIdx} className="pd-itinerary-moment-card">
                                        <img
                                          src={imgUrl}
                                          alt={`Khoảnh khắc ${imgIdx + 1}`}
                                          onError={(e) => {
                                            (e.currentTarget as HTMLImageElement).src = pageData.heroImage || 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80';
                                          }}
                                        />
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Transport Section - Only shown when transport/culinary tags exist */}
                              {Array.isArray(currentDay.transportAndCulinary) && currentDay.transportAndCulinary.length > 0 && (
                                <div style={{ marginBottom: '28px' }}>
                                  <h4 className="pd-itinerary-section-heading">
                                    Phương Tiện & Ẩm Thực
                                  </h4>
                                  <div className="pd-itinerary-tags-wrap">
                                    {currentDay.transportAndCulinary.map((tag: string, tagIdx: number) => (
                                      <span key={tagIdx} className="pd-itinerary-tag">
                                        {tag}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {/* Attractions Section - Only shown when attractions exist */}
                              {Array.isArray(currentDay.attractions) && currentDay.attractions.length > 0 && (
                                <div>
                                  <h4 className="pd-itinerary-section-heading">
                                    Điểm Đến Nổi Bật
                                  </h4>
                                  <div className="pd-itinerary-tags-wrap">
                                    {currentDay.attractions.map((attraction: string, attractionIdx: number) => (
                                      <span key={attractionIdx} className="pd-itinerary-tag">
                                        {attraction}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              )}

                            </div>
                          );
                        })()
                      ) : (
                        /* Tips Panel */
                        <div>
                          <h3 className="pd-itinerary-day-title">
                            Lưu Ý & Mẹo Cho Chuyến Đi
                          </h3>
                          <div className="pd-itinerary-day-desc">
                            <p style={{ marginBottom: '12px' }}>• <strong>Trang phục:</strong> Quý khách nên chuẩn bị quần áo rộng rãi, thoáng mát (vải lanh hoặc cotton) thích hợp cho các buổi tập thiền định & yoga.</p>
                            <p style={{ marginBottom: '12px' }}>• <strong>Giày đi bộ:</strong> Mang theo 01 đôi giày đi bộ êm chân để tham gia hành trình tắm rừng Shinrin-Yoku.</p>
                            <p style={{ marginBottom: '12px' }}>• <strong>Thiết bị điện tử:</strong> Khuyến khích hạn chế sử dụng điện thoại thông minh để tận hưởng sự thanh tĩnh trọn vẹn.</p>
                            <p style={{ marginBottom: '12px' }}>• <strong>Sức khỏe:</strong> Đội ngũ 4U Retreat luôn trang bị đầy đủ dụng cụ sơ cứu y tế và nhân sự đồng hành 1:1.</p>
                          </div>
                        </div>
                      )}
                    </div>

                  </div>

                </div>
              )}

              {/* TAB 3: PRICING & BENEFITS */}
              {activeTab === 'PriceDescription' && (
                <div className="pd-price-table-wrapper">
                  <h3 style={{ fontSize: '1.6rem', fontWeight: '800', color: '#191c1c', marginBottom: '24px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Tag size={24} style={{ color: '#520c75' }} />
                    Pricing &amp; Package Benefits
                  </h3>

                  {/* Enhanced Price Table */}
                  <div className="pd-price-table-container">
                    <table className="pd-price-table">
                      <thead>
                        <tr>
                          <th>GUEST TIER</th>
                          <th>STANDARD RATE</th>
                          <th>SERVICE NOTES &amp; BENEFITS</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="pd-price-row">
                          <td className="pd-price-td-tier">Adult (12+ yrs)</td>
                          <td className="pd-price-td-price">
                            <div className="pd-price-main-val">{pageData.priceText}</div>
                            {pageData.originalPriceText && (
                              <div className="pd-price-orig-val">
                                {pageData.originalPriceText}
                              </div>
                            )}
                            <div className="pd-price-tax-note">Tax excluded</div>
                          </td>
                          <td className="pd-price-td-notes">
                            <span className="pd-price-note-label">Includes: </span>
                            {pageData.adultNote}
                          </td>
                        </tr>
                        <tr className="pd-price-row">
                          <td className="pd-price-td-tier">Child (5 - 11 yrs)</td>
                          <td className="pd-price-td-price">
                            <div className="pd-price-main-val">{pageData.childPriceText}</div>
                          </td>
                          <td className="pd-price-td-notes">
                            <span className="pd-price-note-label">Includes: </span>
                            {pageData.childNote}
                          </td>
                        </tr>
                        <tr className="pd-price-row">
                          <td className="pd-price-td-tier">Infant (&lt; 5 yrs)</td>
                          <td className="pd-price-td-price">
                            <div className="pd-price-main-val pd-price-infant-val">{pageData.infantPriceText}</div>
                          </td>
                          <td className="pd-price-td-notes">
                            <span className="pd-price-note-label">Includes: </span>
                            {pageData.infantNote}
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <h4 style={{ fontSize: '1.2rem', fontWeight: '800', color: '#191c1c', marginBottom: '20px' }}>
                    Featured Inclusions
                  </h4>
                  <div className="pd-inclusions-grid" style={{ marginBottom: '32px' }}>
                    {pageData.inclusions?.map((inc: string, idx: number) => (
                      <div key={idx} style={{ display: 'flex', alignItems: 'flex-start', gap: '12px', fontSize: '0.98rem', color: '#520c75', background: '#f7f4fa', padding: '12px 16px', borderRadius: '14px', border: '1px solid rgba(82, 12, 117, 0.18)' }}>
                        <CheckCircle size={20} style={{ color: '#561269', flexShrink: 0, marginTop: '2px' }} />
                        <span style={{ fontWeight: '700' }}>{inc}</span>
                      </div>
                    ))}
                  </div>

                  <div style={{ background: 'rgba(82, 12, 117, 0.05)', border: '1px dashed #561269', borderRadius: '16px', padding: '20px 24px', fontSize: '0.95rem', color: '#333333', lineHeight: '1.6' }}>
                    <strong>Flexible Rescheduling Policy:</strong> {pageData.bookingPolicyNotes}
                  </div>
                </div>
              )}

              {/* TAB 4: MAP & LOCATION */}
              {activeTab === 'MapsArea' && (
                <div style={{ width: '100%', maxWidth: '100%', margin: 0 }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '16px', marginBottom: '24px' }}>
                    <div>
                      <div style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', backgroundColor: '#f3ecf7', color: '#520c75', padding: '4px 14px', borderRadius: '20px', fontSize: '0.78rem', fontWeight: 800, marginBottom: '12px' }}>
                        <Compass size={14} /> DESTINATION LOCATION
                      </div>
                      <h3 style={{ fontSize: '1.8rem', fontWeight: '800', color: '#111111', margin: '0 0 8px 0', display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <MapPin size={28} style={{ color: '#520c75' }} />
                        Location &amp; Map — {pageData.location}
                      </h3>
                      <p style={{ fontSize: '1rem', color: '#5a4b63', margin: 0, lineHeight: '1.6', fontWeight: 500 }}>
                        {pageData.title} — {pageData.location} ({product.country || 'Vietnam'}). Smooth travel with private VIP transfers.
                      </p>
                    </div>

                    <a
                      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pageData.destinationMap && !pageData.destinationMap.startsWith('http') ? pageData.destinationMap : `${pageData.location}, ${product.country || 'Vietnam'}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '8px',
                        backgroundColor: '#561269',
                        color: '#ffffff',
                        padding: '12px 22px',
                        borderRadius: '30px',
                        fontSize: '0.88rem',
                        fontWeight: 700,
                        textDecoration: 'none',
                        boxShadow: '0 4px 14px rgba(86, 18, 105, 0.25)',
                        transition: 'all 0.2s ease'
                      }}
                    >
                      <Navigation size={16} color="#ffde59" />
                      <span>Open in Google Maps</span>
                    </a>
                  </div>

                  {/* Interactive Google Maps Iframe */}
                  <div
                    style={{
                      position: 'relative',
                      width: '100%',
                      height: '520px',
                      borderRadius: '24px',
                      overflow: 'hidden',
                      border: '1px solid rgba(82, 12, 117, 0.18)',
                      boxShadow: '0 10px 30px rgba(0, 0, 0, 0.04)',
                      backgroundColor: '#f7f4fa'
                    }}
                  >
                    <iframe
                      title={`Map of ${pageData.location}`}
                      src={pageData.mapEmbedUrl}
                      width="100%"
                      height="100%"
                      style={{ border: 0, display: 'block' }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                    />
                  </div>

                  {/* Location Quick Facts Info Box */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '16px', marginTop: '24px' }}>
                    <div style={{ background: '#f7f4fa', padding: '18px 22px', borderRadius: '20px', border: '1px solid rgba(82, 12, 117, 0.18)' }}>
                      <div style={{ fontSize: '0.78rem', color: '#520c75', fontWeight: 800, textTransform: 'uppercase', marginBottom: '4px' }}>Destination</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#111111' }}>{pageData.location}</div>
                    </div>
                    <div style={{ background: '#f7f4fa', padding: '18px 22px', borderRadius: '20px', border: '1px solid rgba(82, 12, 117, 0.18)' }}>
                      <div style={{ fontSize: '0.78rem', color: '#520c75', fontWeight: 800, textTransform: 'uppercase', marginBottom: '4px' }}>Transportation</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#111111' }}>{product.transportation || 'VIP Limousine 4U'}</div>
                    </div>
                    <div style={{ background: '#f7f4fa', padding: '18px 22px', borderRadius: '20px', border: '1px solid rgba(82, 12, 117, 0.18)' }}>
                      <div style={{ fontSize: '0.78rem', color: '#520c75', fontWeight: 800, textTransform: 'uppercase', marginBottom: '4px' }}>Hotel / Resort</div>
                      <div style={{ fontSize: '1.1rem', fontWeight: 800, color: '#111111' }}>{product.hotel || '5-Star Luxury Resort'}</div>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* RIGHT SIDEBAR: ONLY SHOWS ON PRICE DESCRIPTION TAB */}
            {activeTab === 'PriceDescription' && (
              <div>
                <div className="pd-sidebar-card">
                  <div style={{ fontSize: '0.75rem', fontWeight: '700', color: '#5a4b63', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '6px' }}>
                    PACKAGE RATE
                  </div>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '8px', flexWrap: 'wrap' }}>
                    <span style={{ fontSize: '2rem', fontWeight: '800', color: '#561269' }}>{pageData.priceText}</span>
                    {pageData.originalPriceText && (
                      <span style={{ fontSize: '1.1rem', color: '#94a3b8', textDecoration: 'line-through' }}>{pageData.originalPriceText}</span>
                    )}
                    <span style={{ fontSize: '0.9rem', color: '#5a4b63' }}>/ guest</span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#64748b', marginTop: '4px', fontWeight: 500 }}>
                    Taxes excluded (VAT {pageData.vatPercent}%)
                  </div>

                  {/* Booking Form Selectors */}
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginBottom: '24px' }}>
                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#111111', display: 'block', marginBottom: '6px' }}>
                        Preferred Departure Date
                      </label>
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '12px 14px',
                          borderRadius: '12px',
                          border: '1px solid #c1c8c5',
                          fontSize: '0.9rem',
                          color: '#111111',
                          outline: 'none',
                          boxSizing: 'border-box'
                        }}
                      />
                    </div>

                    <div>
                      <label style={{ fontSize: '0.8rem', fontWeight: '700', color: '#111111', display: 'block', marginBottom: '6px' }}>
                        Number of Guests
                      </label>
                      <select
                        value={guests}
                        onChange={(e) => setGuests(e.target.value)}
                        style={{
                          width: '100%',
                          padding: '12px 14px',
                          borderRadius: '12px',
                          border: '1px solid #c1c8c5',
                          fontSize: '0.9rem',
                          color: '#111111',
                          outline: 'none',
                          boxSizing: 'border-box',
                          background: '#ffffff'
                        }}
                      >
                        <option value="1 Guest">1 Guest (Solo Traveler)</option>
                        <option value="2 Guests">2 Guests (Couple)</option>
                        <option value="3-5 Guests">3 - 5 Guests (Family)</option>
                        <option value="Group >5 Guests">Small Group (&gt; 5 Guests)</option>
                      </select>
                    </div>
                  </div>

                  {/* Submit Booking Button — Opens BookingModal (Xác Nhận Đơn Hàng) */}
                  <button
                    type="button"
                    onClick={() => {
                      if (onOpenBooking) {
                        onOpenBooking({
                          ...product,
                          selectedDate: selectedDate || (pageData.departureDates && pageData.departureDates[0]),
                          guests: guests
                        });
                      }
                    }}
                    style={{
                      width: '100%',
                      background: 'linear-gradient(135deg, #062c23 0%, #006d36 100%)',
                      color: '#ffffff',
                      border: 'none',
                      padding: '16px',
                      borderRadius: '30px',
                      fontWeight: '800',
                      fontSize: '1rem',
                      cursor: 'pointer',
                      boxShadow: '0 6px 20px rgba(6, 44, 35, 0.35)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      gap: '8px',
                      transition: 'all 0.25s ease',
                    }}
                    onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.02)'}
                    onMouseLeave={e => e.currentTarget.style.transform = 'none'}
                  >
                    <span>Book Now</span>
                    <ArrowRight size={18} />
                  </button>

                  {/* Why choose us */}
                  <div style={{ borderTop: '1px solid #e1e3e2', paddingTop: '24px', marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '14px' }}>
                    <p style={{ fontSize: '0.72rem', fontWeight: '700', color: '#520c75', textTransform: 'uppercase', letterSpacing: '0.1em', textAlign: 'center', margin: 0 }}>
                      WHY CHOOSE 4U TOURS
                    </p>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#414845', fontSize: '0.9rem', fontWeight: '500' }}>
                      <CheckCircle size={18} style={{ color: '#561269', flexShrink: 0 }} />
                      <span>Experienced local guides &amp; specialists</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#414845', fontSize: '0.9rem', fontWeight: '500' }}>
                      <CheckCircle size={18} style={{ color: '#561269', flexShrink: 0 }} />
                      <span>Private luxury transfers throughout</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#414845', fontSize: '0.9rem', fontWeight: '500' }}>
                      <CheckCircle size={18} style={{ color: '#561269', flexShrink: 0 }} />
                      <span>Small groups &amp; tailor-made itineraries</span>
                    </div>
                  </div>

                </div>
              </div>
            )}

          </div>
        </section>
              </div>
            }
          />
        </div>

        {/* Khách Hàng Nói Gì Về Trải Nghiệm 4U Retreat */}
        {!hideTestimonials && <Testimonials />}
      </ScrollExpandMedia>
      {/* Mobile Floating Sticky Bar */}
      <div
        className="pd-mobile-floating-bar"
        style={{
          position: 'fixed',
          bottom: 0,
          left: 0,
          right: 0,
          zIndex: 9000,
          background: 'rgba(255, 255, 255, 0.96)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(45, 90, 54, 0.15)',
          padding: '12px 20px',
          display: 'none',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxShadow: '0 -6px 25px rgba(0, 0, 0, 0.08)'
        }}
      >
        <div>
          <div style={{ fontSize: '0.72rem', color: '#64748b', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.04em' }}>Giá trọn gói từ</div>
          <div style={{ fontSize: '1.15rem', fontWeight: 800, color: '#006d36' }}>{pageData.priceAdult}</div>
        </div>
        <button
          type="button"
          onClick={() => {
            if (onOpenBooking) {
              onOpenBooking({
                title: pageData.title,
                price: pageData.priceAdult,
                city: pageData.location,
                duration: pageData.duration,
                selectedDate: selectedDate || (pageData.departureDates && pageData.departureDates[0]),
                guests: guests
              });
            }
          }}
          style={{
            padding: '12px 26px',
            borderRadius: '999px',
            background: 'linear-gradient(135deg, #062c23 0%, #006d36 100%)',
            color: '#ffffff',
            fontWeight: 800,
            fontSize: '0.92rem',
            border: 'none',
            cursor: 'pointer',
            boxShadow: '0 4px 14px rgba(0, 109, 54, 0.35)',
            display: 'flex',
            alignItems: 'center',
            gap: '6px'
          }}
        >
          <span>Book Now</span>
          <ArrowRight size={16} />
        </button>
      </div>

    </div>
  );
}
