import React, { useState, useEffect, Suspense, lazy } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import BentoGrid from './components/BentoGrid';
import AudienceBento from './components/AudienceBento';
import PartnerLogos from './components/PartnerLogos';
import Footer from './components/Footer';
import KhongTheBoLoSection from './components/KhongTheBoLoSection';
import UuDaiGioChotSection from './components/UuDaiGioChotSection';
import KhamPhaDiemDenSection from './components/KhamPhaDiemDenSection';
import KollectionSection from './components/KollectionSection';
import { fetchToursApi } from './services/apiService';
import { AuthProvider } from './context/AuthContext';
import { syncToursDataFromApi } from './data/toursData';

// Lazy-loaded pages & heavy modals for faster initial load and smoother navigation
const SearchModal = lazy(() => import('./components/SearchModal'));
const BookingModal = lazy(() => import('./components/BookingModal'));
const ConsultationModal = lazy(() => import('./components/ConsultationModal'));
const DepartureCalendarModal = lazy(() => import('./components/DepartureCalendarModal'));
const ProductDetail = lazy(() => import('./components/ProductDetail'));
const ToursPage = lazy(() => import('./components/ToursPage'));
const DestinationsPage = lazy(() => import('./components/DestinationsPage'));
const ServicesPage = lazy(() => import('./components/ServicesPage'));
const BlogPage = lazy(() => import('./components/BlogPage'));
const AboutPage = lazy(() => import('./components/AboutPage'));
const PromotionsPage = lazy(() => import('./components/PromotionsPage'));
const FAQPage = lazy(() => import('./components/FAQPage'));
const KollectionShopPage = lazy(() => import('./components/KollectionShopPage'));
const RetreatDocQuyen = lazy(() => import('./pages/retreat/retreatdocquyen/RetreatDocQuyen'));
const SapKhoiHanh = lazy(() => import('./pages/retreat/sapkhoihanh/SapKhoiHanh'));
const KhongTheBoLo = lazy(() => import('./pages/retreat/khongthebolo/KhongTheBoLo'));
const UuDaiGioChot = lazy(() => import('./pages/retreat/uudaigiochot/UuDaiGioChot'));
const RetreatHot = lazy(() => import('./pages/retreat/retreathot/RetreatHot'));
const AdminDashboard = lazy(() => import('./components/AdminDashboard'));

export default function App() {
  const [searchOpen, setSearchOpen] = useState<boolean>(false);
  const [calendarOpen, setCalendarOpen] = useState<boolean>(false);
  const [bookingState, setBookingState] = useState<{ open: boolean; tour: any }>({ open: false, tour: null });
  const [consultationState, setConsultationState] = useState<{
    open: boolean;
    tab: 'consultation' | 'custom_tour';
    destination?: string;
  }>({ open: false, tab: 'consultation' });
  const [currentPath, setCurrentPath] = useState<string>(window.location.pathname);

  // PayPal Booking Modal — triggered by "Đặt Ngay" buttons
  const handleOpenBooking = (tourData?: any) => {
    setBookingState({ open: true, tour: tourData || null });
  };

  const handleCloseBooking = () => {
    setBookingState({ open: false, tour: null });
  };

  // Consultation & Custom Tour Modal — 2-in-1 Smart Advisory
  const handleOpenConsultation = (tab: 'consultation' | 'custom_tour' = 'consultation', destination?: string) => {
    setConsultationState({ open: true, tab, destination });
  };

  const handleCloseConsultation = () => {
    setConsultationState({ open: false, tab: 'consultation' });
  };

  // Custom Tour Builder Modal trigger
  const handleOpenCustomTour = (destination?: string) => {
    handleOpenConsultation('custom_tour', destination);
  };

  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname);
    };
    window.addEventListener('popstate', handlePopState);

    // Fetch initial tours data from Backend API once on startup
    const loadInitialData = async () => {
      try {
        const tours = await fetchToursApi();
        if (Array.isArray(tours) && tours.length > 0) {
          syncToursDataFromApi(tours);
        }
      } catch (err) {
        console.warn('[CLIENT INIT DATA WARNING]', err);
      }
    };

    loadInitialData();

    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigateTo = (path: string) => {
    window.history.pushState({}, '', path);
    setCurrentPath(path);
    window.scrollTo(0, 0);
  };

  const normalizeSlug = (path: string) => {
    return path
      .trim()
      .toLowerCase()
      .replace(/^\/+/, '')
      .replace(/^(sanpham|san-pham|productdetail|tours|tour|detail)\/?/, '')
      .split(/[?#]/)[0]
      .replace(/\/$/, '');
  };

  const isProductRoute =
    currentPath.startsWith('/tour/') ||
    currentPath.startsWith('/sanpham/') ||
    currentPath.startsWith('/san-pham/') ||
    currentPath.startsWith('/productdetail') ||
    currentPath.startsWith('/detail/') ||
    (currentPath.startsWith('/tours/') && currentPath !== '/tours' && currentPath !== '/tours/' && !currentPath.startsWith('/tours?'));
  const productSlug = normalizeSlug(currentPath) || 'retreat-chua-lanh';

  const isRetreatDocQuyenRoute = currentPath.startsWith('/retreat/docquyen') || currentPath.startsWith('/retreats-doc-quyen');
  const isSapKhoiHanhRoute = currentPath.startsWith('/retreat/sapkhoihanh') || currentPath.startsWith('/sap-khoi-hanh');
  const isKhongTheBoLoRoute = currentPath.startsWith('/retreat/khongthebolo') || currentPath.startsWith('/khong-the-khong-co');
  const isUuDaiGioChotRoute =
    currentPath.startsWith('/retreat/uudaigiochot') ||
    currentPath.startsWith('/uu-dai-gio-chot') ||
    currentPath.startsWith('/kollection-4u/promotions') ||
    currentPath.startsWith('/promotions') ||
    currentPath.startsWith('/uu-dai');

  const isRetreatHotRoute = currentPath.startsWith('/retreat/retreathot') || currentPath.startsWith('/retreat/hot') || currentPath.startsWith('/retreat-hot') || currentPath === '/retreat';

  const isKollectionRoute =
    currentPath.startsWith('/kollection-4u') ||
    currentPath.startsWith('/kollection') ||
    currentPath.startsWith('/san-pham-vat-ly') ||
    currentPath.startsWith('/shop') ||
    currentPath.startsWith('/store');

  const isToursRoute =
    currentPath === '/tours' ||
    currentPath === '/tours/' ||
    currentPath.startsWith('/tours?') ||
    currentPath.startsWith('/series-retreat') ||
    currentPath.startsWith('/chua-lanh') ||
    currentPath.startsWith('/bao-ton') ||
    currentPath.startsWith('/thien-nhien') ||
    currentPath.startsWith('/thien-nguyen');

  const isBlogRoute =
    currentPath.startsWith('/101-dieu-hay/blog') ||
    currentPath.startsWith('/101-dieu-hay/a-tip-a-day') ||
    currentPath.startsWith('/101-dieu-hay') ||
    currentPath.startsWith('/dieu-hay') ||
    currentPath.startsWith('/blog') ||
    currentPath.startsWith('/tin-tuc') ||
    currentPath.startsWith('/bai-viet');

  const isFaqRoute =
    currentPath.startsWith('/vi-sao-chon-4u/cau-hoi-thuong-gap') ||
    currentPath.startsWith('/cau-hoi-thuong-gap') ||
    currentPath.startsWith('/faq') ||
    currentPath.startsWith('/hoi-dap');

  const isAboutRoute =
    currentPath.startsWith('/vi-sao-chon-4u') ||
    currentPath.startsWith('/about') ||
    currentPath.startsWith('/ve-chung-toi') ||
    currentPath.startsWith('/gioi-thieu');

  const isPromotionsRoute =
    currentPath.startsWith('/kollection-4u/promotions') ||
    currentPath.startsWith('/promotions') ||
    currentPath.startsWith('/uu-dai') ||
    currentPath.startsWith('/khuyen-mai');

  const isDestinationsRoute =
    currentPath.startsWith('/destinations') ||
    currentPath.startsWith('/diem-den') ||
    currentPath.startsWith('/kham-pha-diem-den');
  const isServicesRoute = currentPath.startsWith('/services') || currentPath.startsWith('/dich-vu');
  const isAdminRoute = currentPath.startsWith('/admin');

  const renderCurrentRoute = () => {
    if (isProductRoute) {
      return <ProductDetail productSlug={productSlug} onBackHome={() => navigateTo('/')} onOpenBooking={handleOpenBooking} />;
    }
    if (isRetreatDocQuyenRoute) {
      return <RetreatDocQuyen onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />;
    }
    if (isSapKhoiHanhRoute) {
      return <SapKhoiHanh onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />;
    }
    if (isKhongTheBoLoRoute) {
      return <KhongTheBoLo onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />;
    }
    if (isUuDaiGioChotRoute) {
      return <UuDaiGioChot onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />;
    }
    if (isRetreatHotRoute) {
      return <RetreatHot currentPath={currentPath} onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />;
    }
    if (isKollectionRoute) {
      return <KollectionShopPage currentPath={currentPath} onNavigate={navigateTo} />;
    }
    if (isDestinationsRoute) {
      return <DestinationsPage currentPath={currentPath} onNavigate={navigateTo} onOpenBooking={handleOpenBooking} onOpenCustomTour={handleOpenCustomTour} />;
    }
    if (isBlogRoute) {
      return <BlogPage currentPath={currentPath} onNavigate={navigateTo} onOpenBooking={handleOpenBooking} onOpenCustomTour={handleOpenCustomTour} />;
    }
    if (isToursRoute) {
      return <ToursPage currentPath={currentPath} onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />;
    }
    if (isAdminRoute) {
      return <AdminDashboard currentPath={currentPath} onNavigate={navigateTo} />;
    }
    if (isServicesRoute) {
      return <ServicesPage onOpenBooking={handleOpenBooking} />;
    }
    if (isAboutRoute) {
      return <AboutPage onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />;
    }
    if (isPromotionsRoute) {
      return <PromotionsPage onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />;
    }
    if (isFaqRoute) {
      return <FAQPage />;
    }

    return (
      <main>
        {/* Section 1: Hero */}
        <Hero
          onOpenBooking={handleOpenBooking}
          onOpenCustomTour={handleOpenCustomTour}
          onNavigate={navigateTo}
        />

        {/* Section 2: Sản Phẩm Retreat Độc Quyền (3D Carousel) */}
        <AudienceBento onOpenBooking={handleOpenBooking} onOpenConsultation={handleOpenConsultation} onNavigate={navigateTo} />

        {/* Section 3: Sản Phẩm Sắp Khởi Hành (Bento Grid) */}
        <BentoGrid onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />

        {/* Section 4: Trải Nghiệm Không Thể Bỏ Lỡ */}
        <KhongTheBoLoSection onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />

        {/* Section 5: Ưu Đãi Giờ Chót */}
        <UuDaiGioChotSection onNavigate={navigateTo} onOpenBooking={handleOpenBooking} />

        {/* Section 6: Khám Phá Những Điểm Đến Tuyệt Vời (5 Items) */}
        <KhamPhaDiemDenSection
          onNavigate={navigateTo}
          onOpenBooking={handleOpenBooking}
          onOpenCustomTour={handleOpenCustomTour}
        />

        {/* Section 7: Kollection 4U (Vật Phẩm Tĩnh Dưỡng Độc Bản) */}
        <KollectionSection onNavigate={navigateTo} />

        {/* Section 8: Đối Tác Doanh Nghiệp & Thương Hiệu Đồng Hành */}
        <PartnerLogos />
      </main>
    );
  };

  return (
    <AuthProvider>
      <div className="apple-app" style={{ minHeight: '100vh', background: 'var(--apple-bg)' }}>
        {/* Search Modal (mounted only when open) */}
        {searchOpen && (
          <Suspense fallback={null}>
            <SearchModal isOpen={searchOpen} onClose={() => setSearchOpen(false)} onNavigate={navigateTo} />
          </Suspense>
        )}

        {/* PayPal Checkout Modal — only mounted when open */}
        {bookingState.open && (
          <Suspense fallback={null}>
            <BookingModal
              externalOpen={bookingState.open}
              onExternalClose={handleCloseBooking}
              selectedTour={bookingState.tour}
            />
          </Suspense>
        )}

        {/* Consultation & Custom Tour Lead Form Modal (2-in-1 Dual Tabs) */}
        {consultationState.open && (
          <Suspense fallback={null}>
            <ConsultationModal
              externalOpen={consultationState.open}
              onExternalClose={handleCloseConsultation}
              initialTab={consultationState.tab}
              initialDestination={consultationState.destination}
            />
          </Suspense>
        )}

        {/* Interactive Departure Calendar Modal — only mounted when open */}
        {calendarOpen && (
          <Suspense fallback={null}>
            <DepartureCalendarModal
              isOpen={calendarOpen}
              onClose={() => setCalendarOpen(false)}
              onOpenBooking={handleOpenBooking}
              onNavigate={navigateTo}
            />
          </Suspense>
        )}

        {/* Header — "Đặt Lịch & Tư Vấn" opens Consultation Modal, "Lịch khởi hành" opens Departure Calendar */}
        {!isAdminRoute && (
          <Header
            currentPath={currentPath}
            onOpenSearch={() => setSearchOpen(true)}
            onNavigate={navigateTo}
            onOpenBooking={() => handleOpenConsultation('consultation')}
            onOpenCalendar={() => setCalendarOpen(true)}
            onOpenCustomTour={() => handleOpenConsultation('custom_tour')}
          />
        )}

        {/* Conditional Route Rendering */}
        <Suspense fallback={<div style={{ minHeight: '60vh' }} />}>
          {renderCurrentRoute()}
        </Suspense>

        {/* Footer */}
        {!isAdminRoute && <Footer onNavigate={navigateTo} />}
      </div>
    </AuthProvider>
  );
}
