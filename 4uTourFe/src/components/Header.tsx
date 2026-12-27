import React, { useState, useEffect, useMemo } from 'react';
import {
  Search,
  Menu,
  X,
  ChevronDown,
  Crown,
  Zap,
  Flame,
  Heart,
  Leaf,
  Shield,
  Sparkles,
  Compass,
  BookOpen,
  Star,
  HelpCircle,
  Calendar,
  Briefcase,
  MapPin,
  Gift,
  Truck,
  Feather,
  Users,
  Clock,
  ShoppingBag,
  Award,
  LucideIcon
} from 'lucide-react';
import { fetchMenuCategoriesApi, getCachedQuery, MenuCategoryItem } from '../services/apiService';
import { getMockCategories } from '../data/mockData';

export interface HeaderProps {
  currentPath?: string;
  onOpenSearch?: () => void;
  onNavigate?: (path: string) => void;
  onOpenBooking?: (tourData?: any) => void;
  onOpenCalendar?: () => void;
  onOpenCustomTour?: () => void;
}

export const LANDING_PAGE_SUBMENUS = [
  { id: 'signals', label: 'Why Go?', targetId: 'signals' },
  { id: 'method', label: 'Method', targetId: 'method' },
  { id: 'benefits', label: 'Benefits', targetId: 'benefits' },
  { id: 'faq', label: 'Q · A', targetId: 'faq' }
];

export interface FixedBadgeItem {
  label: string;
  href: string;
  isHighlight: boolean;
  icon: string;
  color: string;
  iconColor?: string;
}

const DEFAULT_FIXED_PARENT_MENUS: FixedBadgeItem[] = [
  { label: 'Signatures 4U', href: '/retreat/docquyen', isHighlight: true, icon: 'none', color: '#ffde59', iconColor: '#ffde59' },
  { label: 'Just Released', href: '/retreat/sapkhoihanh', isHighlight: false, icon: 'none', color: '#ffde59', iconColor: '#ffde59' },
  { label: 'Today’s Deal', href: '/retreat/khongthebolo', isHighlight: false, icon: 'none', color: '#ffde59', iconColor: '#ffde59' },
  { label: 'Last Minute', href: '/retreat/uudaigiochot', isHighlight: false, icon: 'none', color: '#ffde59', iconColor: '#ffde59' }
];

const FOUR_U_TOURS_MENU_DATA: MenuCategory[] = [
  {
    id: 'uniquely-4u',
    title: 'Uniquely 4U',
    hasSubmenu: true,
    href: '/tours',
    headerTitle: 'UNIQUELY 4U',
    color: '#ffffff',
    iconColor: '#ffffff',
    columns: [
      {
        id: 'uniquely-4u-col',
        title: 'Uniquely 4U',
        subtitle: 'Tailored journeys for every traveler',
        color: '#ffde59',
        borderColor: 'rgba(255, 222, 89, 0.35)',
        items: [
          { label: 'Honeymooners', href: '/tours' },
          { label: 'Anniversaries', href: '/tours' },
          { label: 'Romance Travels', href: '/tours' },
          { label: 'Family Trips', href: '/tours' },
          { label: 'Study Tours', href: '/tours' },
          { label: 'Wellness Retreats', href: '/retreat/docquyen' }
        ]
      }
    ]
  },
  {
    id: 'luxurious-services',
    title: 'Luxurious Services',
    hasSubmenu: true,
    href: '/services',
    headerTitle: 'LUXURIOUS SERVICES',
    color: '#ffffff',
    iconColor: '#ffffff',
    columns: [
      {
        id: 'luxurious-services-col',
        title: 'Luxurious Services',
        subtitle: 'Seamless arrival & VIP comfort',
        color: '#ffde59',
        borderColor: 'rgba(255, 222, 89, 0.35)',
        items: [
          { label: 'Visa & Fast-track', href: '/services' },
          { label: 'Transportations', href: '/services' },
          { label: 'Excursions', href: '/destinations' }
        ]
      }
    ]
  },
  {
    id: 'hot-news',
    title: 'Hot News',
    hasSubmenu: true,
    href: '/blog',
    headerTitle: 'HOT NEWS',
    color: '#ffffff',
    iconColor: '#ffffff',
    columns: [
      {
        id: 'hot-news-col',
        title: 'Hot News',
        subtitle: 'Stories, inspiration & travel updates',
        color: '#ffde59',
        borderColor: 'rgba(255, 222, 89, 0.35)',
        items: [
          { label: 'A Quote A Day', href: '/blog' },
          { label: 'Blogs', href: '/blog' }
        ]
      }
    ]
  },
  {
    id: 'kollections-4u',
    title: 'Kollections 4U',
    hasSubmenu: true,
    href: '/kollection-4u',
    headerTitle: 'KOLLECTIONS 4U',
    color: '#ffffff',
    iconColor: '#ffffff',
    columns: [
      {
        id: 'kollections-4u-col',
        title: 'Kollections 4U',
        subtitle: 'Exclusive gifts & travel essentials',
        color: '#ffde59',
        borderColor: 'rgba(255, 222, 89, 0.35)',
        items: [
          { label: 'New Arrivals', href: '/kollection-4u' },
          { label: 'A Must-Have', href: '/kollection-4u' },
          { label: 'EXCLUSIVE', href: '/kollection-4u', badge: 'VIP', badgeColor: '#ffde59' },
          { label: 'Promotions', href: '/promotions', badge: 'SALE', badgeColor: '#dd3333' }
        ]
      }
    ]
  },
  {
    id: 'work-opportunities',
    title: 'Work Opportunities',
    hasSubmenu: true,
    href: '/about',
    headerTitle: 'WORK OPPORTUNITIES',
    color: '#ffffff',
    iconColor: '#ffffff',
    columns: [
      {
        id: 'work-opportunities-col',
        title: 'Work Opportunities',
        subtitle: 'Join the 4U Tours team',
        color: '#ffde59',
        borderColor: 'rgba(255, 222, 89, 0.35)',
        items: [
          { label: 'Full-time', href: '/about' },
          { label: 'Part-time', href: '/about' },
          { label: 'Projects', href: '/about' }
        ]
      }
    ]
  },
  {
    id: 'about-4u-tours',
    title: 'About 4U Tours',
    hasSubmenu: true,
    href: '/about',
    headerTitle: 'ABOUT 4U TOURS',
    color: '#ffffff',
    iconColor: '#ffffff',
    columns: [
      {
        id: 'about-4u-tours-col',
        title: 'About 4U Tours',
        subtitle: 'Surprise & Delight since 2012',
        color: '#ffde59',
        borderColor: 'rgba(255, 222, 89, 0.35)',
        items: [
          { label: 'Core Values', href: '/about' },
          { label: 'What & How Uniquely 4U?', href: '/about' },
          { label: 'VAT Information', href: '/faq' }
        ]
      }
    ]
  }
];

const ICON_MAP: Record<string, LucideIcon> = {
  crown: Crown,
  workspace_premium: Crown,
  workspacepremium: Crown,
  premium: Crown,
  award: Award,
  calendar: Calendar,
  calendartoday: Calendar,
  calendar_today: Calendar,
  flame: Flame,
  fire: Flame,
  local_fire_department: Flame,
  localfiredepartment: Flame,
  hot: Flame,
  timer: Clock,
  clock: Clock,
  zap: Zap,
  leaf: Leaf,
  leafygreen: Leaf,
  eco: Leaf,
  nature: Leaf,
  park: Leaf,
  forest: Leaf,
  heart: Heart,
  healing: Heart,
  favorite: Heart,
  spa: Heart,
  compass: Compass,
  explore: Compass,
  travel_explore: Compass,
  travelexplore: Compass,
  bookopen: BookOpen,
  book: BookOpen,
  menu_book: BookOpen,
  menubook: BookOpen,
  article: BookOpen,
  shoppingbag: ShoppingBag,
  bag: ShoppingBag,
  shopping_bag: ShoppingBag,
  card_giftcard: Gift,
  cardgiftcard: Gift,
  gift: Gift,
  backpack: Briefcase,
  mappin: MapPin,
  pin: MapPin,
  location_on: MapPin,
  locationon: MapPin,
  sparkles: Sparkles,
  star: Star,
  stars: Star,
  shield: Shield,
  users: Users,
  volunteer_activism: Heart,
  volunteeractivism: Heart,
  help: HelpCircle,
  helpcircle: HelpCircle,
  help_circle: HelpCircle,
  briefcase: Briefcase,
  feather: Feather,
  truck: Truck
};

export const renderMenuIcon = (iconName?: string | LucideIcon | any, size = 16, color?: string) => {
  if (!iconName) return null;

  // 1. If it's a React component (e.g. LucideIcon function/component)
  if (typeof iconName === 'function' || (typeof iconName === 'object' && iconName.$$typeof)) {
    const Component = iconName;
    return <Component size={size} style={{ color: color || 'currentColor', flexShrink: 0 }} />;
  }

  // 2. String identifier: check Lucide map first to render instant SVG and eliminate FOUT text completely
  const nameStr = String(iconName).trim();
  const rawLower = nameStr.toLowerCase();
  const normalizedLower = rawLower.replace(/[-_ ]/g, '');

  const LucideComponent = ICON_MAP[rawLower] || ICON_MAP[normalizedLower];
  if (LucideComponent) {
    return <LucideComponent size={size} style={{ color: color || 'currentColor', flexShrink: 0 }} />;
  }

  // 3. Fallback for custom Material Symbols with bounded width/height to avoid raw text spill
  return (
    <span
      className="material-symbols-outlined"
      style={{
        fontSize: `${size}px`,
        width: `${size}px`,
        height: `${size}px`,
        color: color || 'currentColor',
        lineHeight: 1,
        verticalAlign: 'middle',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        overflow: 'hidden'
      }}
    >
      {nameStr}
    </span>
  );
};

export interface ColumnSubItem {
  label: string;
  href: string;
  badge?: string;
  badgeColor?: string;
}

export interface DynamicColumn {
  id: string;
  title: string;
  subtitle?: string;
  icon?: string;
  color: string;
  iconColor?: string;
  borderColor: string;
  items: ColumnSubItem[];
  directHref?: string;
}

interface MenuCategory {
  id: string;
  title: string;
  hasSubmenu: boolean;
  href: string;
  headerTitle: string;
  icon?: string;
  color?: string;
  iconColor?: string;
  columns?: DynamicColumn[];
}

export default function Header({
  currentPath = '',
  onNavigate,
  onOpenBooking,
  onOpenCalendar
}: HeaderProps) {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [row2Visible, setRow2Visible] = useState<boolean>(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const [mobileExpandedCat, setMobileExpandedCat] = useState<string | null>(null);
  const [liveCategories, setLiveCategories] = useState<MenuCategoryItem[]>(() => {
    const cached = getCachedQuery<MenuCategoryItem[]>('section:categories');
    if (cached && Array.isArray(cached) && cached.length > 0) {
      return cached;
    }
    return getMockCategories();
  });
  const [activeLandingSection, setActiveLandingSection] = useState<string>('signals');

  const isDetailPage = useMemo(() => {
    const path = currentPath || (typeof window !== 'undefined' ? window.location.pathname : '');
    return (
      path.startsWith('/productdetail') ||
      path.startsWith('/sanpham') ||
      path.startsWith('/san-pham') ||
      path.startsWith('/tour/') ||
      path.startsWith('/tours/') ||
      (path.startsWith('/retreat/') &&
        !['/retreat/docquyen', '/retreat/sapkhoihanh', '/retreat/khongthebolo', '/retreat/uudaigiochot', '/retreat/hot'].includes(path))
    );
  }, [currentPath]);

  useEffect(() => {
    fetchMenuCategoriesApi()
      .then((cats) => {
        if (Array.isArray(cats) && cats.length > 0) {
          setLiveCategories(cats);
        }
      })
      .catch(() => { });
  }, []);

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const scrollY = window.scrollY;
        const isScrolled = scrollY > 50;
        setScrolled(prev => (prev === isScrolled ? prev : isScrolled));
        const nextRow2Visible = !isScrolled || isDetailPage;
        setRow2Visible(prev => (prev === nextRow2Visible ? prev : nextRow2Visible));

        // Track active landing page section when on detail page
        if (isDetailPage) {
          if (scrollY < 120) {
            setActiveLandingSection(prev => (prev === 'signals' ? prev : 'signals'));
            return;
          }

          const sectionIds = ['signals', 'benefits', 'method', 'faq'];
          const scrollPosition = scrollY + 180;

          for (let i = sectionIds.length - 1; i >= 0; i--) {
            const el = document.getElementById(sectionIds[i]);
            if (el) {
              const top = el.getBoundingClientRect().top + scrollY;
              if (scrollPosition >= top) {
                const nextId = sectionIds[i];
                setActiveLandingSection(prev => (prev === nextId ? prev : nextId));
                break;
              }
            }
          }
        }
      });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [isDetailPage]);

  const handleScrollToLandingSection = (targetId: string) => {
    setActiveCategory(null);
    setMobileMenuOpen(false);
    setActiveLandingSection(targetId);

    // Fallback alias lookup
    const aliasMap: Record<string, string[]> = {
      'signals': ['signals', 'tin-hieu', 'chuong-trinh', 'vi-sao-can'],
      'benefits': ['benefits', 'loi-ich'],
      'method': ['method', 'phuong-phap', 'about-3d'],
      'faq': ['faq', 'hoi-dap']
    };

    const candidates = aliasMap[targetId] || [targetId];
    let targetElement: HTMLElement | null = null;
    for (const cid of candidates) {
      const el = document.getElementById(cid);
      if (el) {
        targetElement = el;
        break;
      }
    }
    if (!targetElement) {
      targetElement = document.querySelector(`[id*="${targetId}"]`);
    }

    if (targetElement) {
      const headerOffset = 90;
      const elementPosition = targetElement.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: Math.max(0, offsetPosition),
        behavior: 'smooth'
      });
    }
  };

  // Helper to resolve icon for menu category item
  const getCategoryIcon = (item: MenuCategoryItem): string => {
    if (item.icon === 'none' || item.icon === '' || item.icon === null) return '';
    if (item.icon) return item.icon;
    return '';
  };

  // 1. Fixed Top Badges (dynamic from API/Admin liveCategories, fallback to 4U Tours defaults)
  const fixedBadges = useMemo(() => {
    const fixedFromDb = liveCategories.filter((c) => c.menuType === 'fixed_top');
    if (fixedFromDb.length > 0) {
      return fixedFromDb.map((c) => {
        const iconName = getCategoryIcon(c);
        const color = c.color || '#ffde59';
        return {
          label: c.name,
          href:
            c.slug === 'doc-quyen'
              ? '/retreat/docquyen'
              : c.slug === 'sap-khoi-hanh'
                ? '/retreat/sapkhoihanh'
                : c.slug === 'khong-the-bo-lo'
                  ? '/retreat/khongthebolo'
                  : c.slug === 'uu-dai-gio-chot'
                    ? '/retreat/uudaigiochot'
                    : `/retreat/${c.slug}`,
          isHighlight:
            c.slug === 'doc-quyen' || c.slug === 'docquyen' || c.icon === 'Crown' || c.icon === 'workspace_premium',
          icon: iconName,
          color,
          iconColor: c.iconColor || color
        };
      });
    }
    return DEFAULT_FIXED_PARENT_MENUS;
  }, [liveCategories]);

  // 2. Dynamic Menu Data built directly from liveCategories (fallback to 4U Tours defaults if empty)
  const menuData: MenuCategory[] = useMemo(() => {
    const parentCats = liveCategories.filter(
      (c) => c.menuType !== 'fixed_top' && !c.parentSlug
    );

    if (parentCats.length === 0) {
      return FOUR_U_TOURS_MENU_DATA;
    }

    return parentCats.map((parent) => {
      const children = liveCategories.filter((c) => c.parentSlug === parent.slug);

      if (children.length === 0) {
        return {
          id: parent.slug,
          title: parent.name,
          hasSubmenu: false,
          href: `/${parent.slug}`,
          headerTitle: parent.name.toUpperCase(),
          icon: getCategoryIcon(parent),
          color: parent.color || '#ffffff',
          iconColor: parent.iconColor || parent.color || '#ffffff',
          columns: []
        };
      }

      const columns: DynamicColumn[] = children.map((child) => {
        let items: ColumnSubItem[] = [];

        if (child.subItems && Array.isArray(child.subItems) && child.subItems.length > 0) {
          items = child.subItems.map((si) => ({
            label: si.label,
            href: si.href || `/${parent.slug}/${child.slug}`,
            badge: si.badge,
            badgeColor: si.badgeColor || '#f97316'
          }));
        } else if (child.subItems && Array.isArray(child.subItems) && child.subItems.length === 0) {
          items = [];
        } else {
          if (parent.slug === 'series-retreat') {
            items = [
              { label: 'Hot Tours', href: `/series-retreat/${child.slug}/hot`, badge: 'HOT', badgeColor: '#f97316' },
              { label: 'New Tours', href: `/series-retreat/${child.slug}/moi`, badge: 'NEW', badgeColor: '#38bdf8' },
              { label: 'Last Minute Deals', href: `/series-retreat/${child.slug}/last-minute`, badge: 'DEAL', badgeColor: '#ffde59' }
            ];
          } else if (parent.slug === 'diem-den') {
            items = [
              { label: 'Hot Tours', href: `/diem-den/${child.slug}/hot`, badge: 'HOT', badgeColor: '#f97316' },
              { label: 'New Tours', href: `/diem-den/${child.slug}/moi`, badge: 'NEW', badgeColor: '#38bdf8' },
              { label: 'Last Minute Deals', href: `/diem-den/${child.slug}/last-minute`, badge: 'DEAL', badgeColor: '#ffde59' }
            ];
          }
        }

        return {
          id: child.slug,
          title: child.name,
          subtitle: child.description,
          icon: getCategoryIcon(child),
          color: child.color || '#ffde59',
          iconColor: child.iconColor || child.color || '#ffde59',
          borderColor: child.color ? `${child.color}55` : 'rgba(255, 222, 89, 0.35)',
          directHref: items.length === 0 ? `/${parent.slug}/${child.slug}` : undefined,
          items
        };
      });

      return {
        id: parent.slug,
        title: parent.name,
        hasSubmenu: true,
        href: `/${parent.slug}`,
        headerTitle: parent.name.toUpperCase(),
        icon: getCategoryIcon(parent),
        color: parent.color || '#ffffff',
        iconColor: parent.iconColor || parent.color || '#ffffff',
        columns
      };
    });
  }, [liveCategories]);

  const activeCategoryData = menuData.find((m) => m.id === activeCategory);
  const showLandingSubmenu = isDetailPage && scrolled;
  const isRow2Open = showLandingSubmenu || row2Visible;

  return (
    <>
      <div
        className={`apple-header-wrapper main-header-bar ${scrolled ? 'is-scrolled' : ''}`}
        onMouseEnter={() => {
          if (!row2Visible) setRow2Visible(true);
        }}
        onMouseLeave={() => {
          setActiveCategory(null);
          if (!isDetailPage && window.scrollY > 50) {
            setRow2Visible(false);
          }
        }}
        style={{
          background: '#282828',
          backgroundImage: 'linear-gradient(180deg, #2d2d2d 0%, #222222 100%)',
          borderBottom: '4px solid #000000',
          boxShadow: scrolled ? '0 10px 30px rgba(0, 0, 0, 0.55)' : '0 4px 16px rgba(0, 0, 0, 0.35)',
          fontFamily: "'Source Sans Pro', sans-serif"
        }}
      >
        <div className="main-header-inner">
          {/* 1. Left Column: Logo */}
          <a
            href="/"
            onClick={(e) => {
              e.preventDefault();
              if (onNavigate) onNavigate('/');
            }}
            className="main-header-logo-link"
            onMouseEnter={(e) => {
              setActiveCategory(null);
              e.currentTarget.style.opacity = '1';
            }}
            onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.95')}
          >
            <img
              src="https://4utours.com/wp-content/uploads/2026/09/White-Logo-4U-Tours_260831-Ming.png"
              alt="4U Tours"
              className="main-header-logo-img"
            />
          </a>

          {/* 2. Middle Column: Navigation */}
          <div className="main-header-nav-col">
            {/* Row 1: Fixed Badges (yellow #ffde59 links on #282828 with #000 bottom divider like 4utours.com) */}
            <div
              className="main-header-badges-row hide-mobile"
              onMouseEnter={() => setActiveCategory(null)}
              style={{
                borderBottom: '2px solid #000000',
                paddingBottom: '6px',
                marginBottom: '4px',
                width: '100%'
              }}
            >
              {fixedBadges.map((b, idx) => (
                <a
                  key={idx}
                  href={b.href}
                  onClick={(e) => {
                    if (b.href && b.href.startsWith('/')) {
                      e.preventDefault();
                      if (onNavigate) onNavigate(b.href);
                    }
                    setActiveCategory(null);
                  }}
                  className="main-header-badge-link"
                  style={{
                    color: '#ffde59',
                    fontFamily: "'Source Sans Pro', sans-serif",
                    fontSize: '18px',
                    fontWeight: 700
                  }}
                  onMouseEnter={(e) => {
                    setActiveCategory(null);
                    e.currentTarget.style.transform = 'translateY(-1px)';
                    e.currentTarget.style.color = '#ffffff';
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.transform = 'none';
                    e.currentTarget.style.color = '#ffde59';
                  }}
                >
                  <span style={{ whiteSpace: 'nowrap' }}>{b.label}</span>
                </a>
              ))}
            </div>

            {/* Row 2: Main Navigation Items / Landing Page Submenus on Detail Page */}
            <div
              style={{
                maxHeight: isRow2Open ? '48px' : '0px',
                opacity: isRow2Open ? 1 : 0,
                overflow: 'hidden',
                pointerEvents: isRow2Open ? 'auto' : 'none',
                transition:
                  'max-height 0.35s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.3s ease',
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                whiteSpace: 'nowrap',
                minHeight: isRow2Open ? '34px' : '0px'
              }}
            >
              {showLandingSubmenu ? (
                <nav
                  className="hide-mobile"
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: '100%'
                  }}
                >
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      background: 'rgba(16, 26, 20, 0.7)',
                      backdropFilter: 'blur(20px)',
                      WebkitBackdropFilter: 'blur(20px)',
                      border: '1px solid rgba(255, 255, 255, 0.1)',
                      borderRadius: '9999px',
                      padding: '3px 5px',
                      gap: '4px',
                      boxShadow: '0 4px 24px rgba(0, 0, 0, 0.3)'
                    }}
                  >
                    {LANDING_PAGE_SUBMENUS.map((item) => {
                      const isActive = activeLandingSection === item.targetId;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleScrollToLandingSection(item.targetId)}
                          style={{
                            background: isActive
                              ? 'linear-gradient(135deg, rgba(82, 12, 117, 0.45) 0%, rgba(111, 4, 120, 0.35) 100%)'
                              : 'transparent',
                            border: isActive
                              ? '1px solid rgba(255, 222, 89, 0.65)'
                              : '1px solid transparent',
                            borderRadius: '9999px',
                            color: isActive ? '#ffde59' : 'rgba(255, 255, 255, 0.8)',
                            fontSize: '0.88rem',
                            fontWeight: isActive ? 700 : 500,
                            letterSpacing: '0.01em',
                            padding: '5px 18px',
                            cursor: 'pointer',
                            display: 'inline-flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            whiteSpace: 'nowrap',
                            outline: 'none',
                            transition: 'all 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
                            boxShadow: isActive ? '0 2px 10px rgba(255, 222, 89, 0.22)' : 'none'
                          }}
                        >
                          <span>{item.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </nav>
              ) : (
                <nav className="main-header-menu-nav hide-mobile">
                  {menuData.map((item) => (
                    <div
                      key={item.id}
                      className="main-header-menu-item"
                      onMouseEnter={() =>
                        item.hasSubmenu
                          ? setActiveCategory(item.id)
                          : setActiveCategory(null)
                      }
                    >
                      {item.hasSubmenu ? (
                        <button
                          onClick={(e) => {
                            if (item.href && item.href.startsWith('/')) {
                              e.preventDefault();
                              if (onNavigate) onNavigate(item.href);
                              setActiveCategory(null);
                            } else {
                              setActiveCategory(
                                activeCategory === item.id ? null : item.id
                              );
                            }
                          }}
                          className="main-header-menu-btn"
                          style={{
                            color:
                              activeCategory === item.id ? '#4ade80' : (item.color || '#ffffff')
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.color = '#4ade80')
                          }
                          onMouseLeave={(e) => {
                            if (activeCategory !== item.id)
                              e.currentTarget.style.color = item.color || '#ffffff';
                          }}
                        >
                          {item.icon && renderMenuIcon(item.icon, 16, activeCategory === item.id ? '#4ade80' : (item.iconColor || item.color))}
                          <span style={{ whiteSpace: 'nowrap' }}>
                            {item.title}
                          </span>
                          <ChevronDown
                            size={14}
                            style={{
                              transform:
                                activeCategory === item.id
                                  ? 'rotate(180deg)'
                                  : 'none',
                              transition: 'transform 0.25s ease',
                              opacity: 0.85,
                              color:
                                activeCategory === item.id
                                  ? '#4ade80'
                                  : (item.color || 'currentColor'),
                              flexShrink: 0
                            }}
                          />
                        </button>
                      ) : (
                        <a
                          href={item.href}
                          onClick={(e) => {
                            if (item.href && item.href.startsWith('/')) {
                              e.preventDefault();
                              if (onNavigate) onNavigate(item.href);
                            }
                            setActiveCategory(null);
                          }}
                          className="main-header-menu-btn"
                          style={{
                            color: item.color || '#ffffff'
                          }}
                          onMouseEnter={(e) =>
                            (e.currentTarget.style.color = '#4ade80')
                          }
                          onMouseLeave={(e) => {
                            if (activeCategory !== item.id)
                              e.currentTarget.style.color = item.color || '#ffffff';
                          }}
                        >
                          {item.icon && renderMenuIcon(item.icon, 16, item.iconColor || item.color)}
                          <span style={{ whiteSpace: 'nowrap' }}>
                            {item.title}
                          </span>
                        </a>
                      )}
                    </div>
                  ))}
                </nav>
              )}
            </div>
          </div>

          {/* 3. Right Column: Action Buttons */}
          <div className="main-header-actions-col">
            {/* Button Departure Calendar */}
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                if (onOpenCalendar) {
                  onOpenCalendar();
                } else if (onNavigate) {
                  onNavigate('/retreat/sapkhoihanh');
                }
              }}
              className="header-btn-calendar hide-mobile"
              onMouseEnter={(e) => {
                setActiveCategory(null);
                e.currentTarget.style.background =
                  'linear-gradient(135deg, #fde047 0%, #ca8a04 100%)';
                e.currentTarget.style.borderColor = '#fef08a';
                e.currentTarget.style.transform = 'scale(1.03)';
                e.currentTarget.style.boxShadow =
                  '0 8px 24px rgba(255, 222, 89, 0.45)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  'linear-gradient(135deg, #ffde59 0%, #eab308 100%)';
                e.currentTarget.style.borderColor = 'rgba(255, 222, 89, 0.65)';
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow =
                  '0 6px 20px rgba(255, 222, 89, 0.3)';
              }}
            >
              <Calendar size={15} style={{ color: '#111111' }} />
              <span>Departure Calendar</span>
            </button>

            {/* Primary CTA Button: Book & Inquire */}
            <button
              type="button"
              onClick={() => {
                if (onOpenBooking) onOpenBooking();
              }}
              className="header-btn-booking hide-mobile"
              onMouseEnter={(e) => {
                setActiveCategory(null);
                e.currentTarget.style.background =
                  'linear-gradient(135deg, #6f0478 0%, #520c75 100%)';
                e.currentTarget.style.borderColor = '#ffde59';
                e.currentTarget.style.transform = 'scale(1.03)';
                e.currentTarget.style.boxShadow =
                  '0 8px 24px rgba(111, 4, 120, 0.55)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background =
                  'linear-gradient(135deg, #561269 0%, #6f0478 100%)';
                e.currentTarget.style.borderColor =
                  'rgba(255, 222, 89, 0.4)';
                e.currentTarget.style.transform = 'none';
                e.currentTarget.style.boxShadow =
                  '0 6px 20px rgba(82, 12, 117, 0.45)';
              }}
            >
              <Sparkles size={15} style={{ color: '#ffde59' }} />
              <span style={{ whiteSpace: 'nowrap' }}>Book &amp; Inquire</span>
            </button>

            {/* Mobile Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-toggle-btn"
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Dynamic Multi-Column Luxury Card Mega Menu */}
        {activeCategory && activeCategoryData && activeCategoryData.hasSubmenu && (
          <div
            style={{
              position: 'absolute',
              top: '100%',
              left: 0,
              right: 0,
              background: 'rgba(40, 40, 40, 0.96)',
              backdropFilter: 'blur(28px) saturate(190%)',
              WebkitBackdropFilter: 'blur(28px) saturate(190%)',
              borderBottom: '3px solid #520c75',
              boxShadow: '0 25px 50px rgba(0, 0, 0, 0.55)',
              zIndex: 9995,
              animation: 'fadeInFlyout 0.25s cubic-bezier(0.16, 1, 0.3, 1)'
            }}
          >
            <div
              style={{
                maxWidth: '1280px',
                margin: '0 auto',
                padding: '24px 36px 28px'
              }}
            >
              {activeCategoryData.columns && activeCategoryData.columns.length > 0 && (
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: `repeat(${activeCategoryData.columns.length}, 1fr)`,
                    gap: '20px'
                  }}
                >
                  {activeCategoryData.columns.map((col) => {
                    return (
                      <div
                        key={col.id}
                        style={{
                          background: 'rgba(255, 255, 255, 0.03)',
                          border: `1px solid ${col.borderColor}`,
                          borderRadius: '16px',
                          padding: '16px 16px 14px',
                          display: 'flex',
                          flexDirection: 'column',
                          backdropFilter: 'blur(12px)',
                          transition: 'all 0.25s cubic-bezier(0.16, 1, 0.3, 1)',
                          cursor: col.directHref ? 'pointer' : 'default'
                        }}
                        onClick={() => {
                          if (col.directHref) {
                            if (onNavigate) onNavigate(col.directHref);
                            setActiveCategory(null);
                          }
                        }}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.transform = 'translateY(-2px)';
                          e.currentTarget.style.background =
                            'rgba(255, 255, 255, 0.06)';
                          e.currentTarget.style.borderColor = col.color;
                        }}
                        onMouseLeave={(e) => {
                          e.currentTarget.style.transform = 'none';
                          e.currentTarget.style.background =
                            'rgba(255, 255, 255, 0.03)';
                          e.currentTarget.style.borderColor = col.borderColor;
                        }}
                      >
                        {/* Column Header */}
                        <div
                          style={{
                            paddingBottom: col.items.length > 0 ? '10px' : '0',
                            marginBottom: col.items.length > 0 ? '10px' : '0',
                            borderBottom:
                              col.items.length > 0
                                ? '1px solid rgba(255, 255, 255, 0.08)'
                                : 'none',
                            userSelect: 'none'
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {col.icon && (
                              <div
                                style={{
                                  width: '26px',
                                  height: '26px',
                                  borderRadius: '7px',
                                  backgroundColor: `${col.iconColor || col.color}22`,
                                  border: `1px solid ${col.iconColor || col.color}44`,
                                  color: col.iconColor || col.color,
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'center',
                                  flexShrink: 0
                                }}
                              >
                                {renderMenuIcon(col.icon, 16, col.iconColor || col.color)}
                              </div>
                            )}
                            <h4
                              style={{
                                margin: 0,
                                fontSize: '1rem',
                                fontWeight: 800,
                                color: col.color,
                                letterSpacing: '-0.01em'
                              }}
                            >
                              {col.title}
                            </h4>
                          </div>
                          {col.subtitle && (
                            <p
                              style={{
                                margin: '6px 0 0',
                                paddingLeft: col.icon ? '34px' : '0',
                                fontSize: '0.78rem',
                                color: 'rgba(255, 255, 255, 0.6)',
                                fontWeight: 400,
                                lineHeight: 1.35
                              }}
                            >
                              {col.subtitle}
                            </p>
                          )}
                        </div>

                        {/* Sub-items if present */}
                        {col.items.length > 0 && (
                          <div
                            style={{
                              display: 'flex',
                              flexDirection: 'column',
                              gap: '4px'
                            }}
                          >
                            {col.items.map((sub, sIdx) => (
                              <a
                                key={sIdx}
                                href={sub.href}
                                onClick={(e) => {
                                  e.preventDefault();
                                  if (onNavigate) onNavigate(sub.href);
                                  setActiveCategory(null);
                                }}
                                style={{
                                  display: 'flex',
                                  alignItems: 'center',
                                  justifyContent: 'space-between',
                                  padding: '5px 0',
                                  color: 'rgba(255, 255, 255, 0.92)',
                                  textDecoration: 'none',
                                  fontSize: '0.92rem',
                                  fontWeight: 600,
                                  transition: 'all 0.2s ease',
                                  background: 'transparent',
                                  border: 'none'
                                }}
                                onMouseEnter={(e) => {
                                  e.currentTarget.style.color = col.color;
                                  e.currentTarget.style.transform =
                                    'translateX(4px)';
                                }}
                                onMouseLeave={(e) => {
                                  e.currentTarget.style.color =
                                    'rgba(255, 255, 255, 0.92)';
                                  e.currentTarget.style.transform =
                                    'translateX(0)';
                                }}
                              >
                                <span>{sub.label}</span>
                                {sub.badge && (
                                  <span
                                    style={{
                                      fontSize: '0.62rem',
                                      fontWeight: 800,
                                      padding: '1px 6px',
                                      borderRadius: '999px',
                                      backgroundColor: `${sub.badgeColor || col.color
                                        }22`,
                                      color: sub.badgeColor || col.color,
                                      border: `1px solid ${sub.badgeColor || col.color
                                        }44`,
                                      letterSpacing: '0.04em'
                                    }}
                                  >
                                    {sub.badge}
                                  </span>
                                )}
                              </a>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Backdrop */}
      {activeCategory && (
        <div
          onClick={() => setActiveCategory(null)}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0, 0, 0, 0.7)',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            zIndex: 9990
          }}
        />
      )}

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            top: '84px',
            background: 'rgba(40, 40, 40, 0.98)',
            backdropFilter: 'blur(24px)',
            zIndex: 9999,
            padding: '24px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '10px',
            overflowY: 'auto'
          }}
        >
          {/* Top 4 Parent Menus in Mobile Drawer */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '8px',
            paddingBottom: '14px',
            borderBottom: '1px solid rgba(255, 255, 255, 0.12)'
          }}>
            {fixedBadges.map((b, idx) => (
              <a
                key={idx}
                href={b.href}
                onClick={(e) => {
                  if (b.href && b.href.startsWith('/')) {
                    e.preventDefault();
                    if (onNavigate) onNavigate(b.href);
                  }
                  setMobileMenuOpen(false);
                }}
                style={{
                  backgroundColor: b.isHighlight ? 'rgba(74, 222, 128, 0.15)' : 'rgba(255, 255, 255, 0.05)',
                  border: b.isHighlight ? '1px solid rgba(74, 222, 128, 0.4)' : '1px solid rgba(255, 255, 255, 0.1)',
                  borderRadius: '10px',
                  padding: '10px 12px',
                  color: b.isHighlight ? '#4ade80' : '#ffffff',
                  fontSize: '0.85rem',
                  fontWeight: 700,
                  textDecoration: 'none',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '8px'
                }}
              >
                {renderMenuIcon(b.icon, 16, b.iconColor || b.color || (b.isHighlight ? '#facc15' : undefined))}
                <span>{b.label}</span>
              </a>
            ))}
          </div>

          {/* If on Detail Page: Display the 4 Landing Page Submenus in Mobile Drawer */}
          {isDetailPage && (
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.03)',
              borderRadius: '16px',
              padding: '12px',
              border: '1px solid rgba(255, 255, 255, 0.08)',
              marginBottom: '12px'
            }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'rgba(255, 255, 255, 0.65)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '8px', paddingLeft: '4px' }}>
                Page Sections
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '6px' }}>
                {LANDING_PAGE_SUBMENUS.map((item) => {
                  const isActive = activeLandingSection === item.targetId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleScrollToLandingSection(item.targetId)}
                      style={{
                        background: isActive ? 'rgba(74, 222, 128, 0.18)' : 'rgba(255, 255, 255, 0.04)',
                        border: isActive ? '1px solid rgba(74, 222, 128, 0.45)' : '1px solid rgba(255, 255, 255, 0.06)',
                        borderRadius: '10px',
                        padding: '9px 12px',
                        color: isActive ? '#4ade80' : 'rgba(255, 255, 255, 0.75)',
                        fontSize: '0.85rem',
                        fontWeight: isActive ? 700 : 500,
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        textAlign: 'center',
                        transition: 'all 0.2s ease',
                        outline: 'none'
                      }}
                    >
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {menuData.map((cat, idx) => (
            <div
              key={idx}
              style={{ borderBottom: '1px solid rgba(255,255,255,0.08)' }}
            >
              {cat.hasSubmenu ? (
                <>
                  <button
                    onClick={() =>
                      setMobileExpandedCat(
                        mobileExpandedCat === cat.id ? null : cat.id
                      )
                    }
                    style={{
                      width: '100%',
                      padding: '14px 0',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      background: 'none',
                      border: 'none',
                      color: '#ffffff',
                      fontSize: '1.05rem',
                      fontWeight: '600',
                      cursor: 'pointer'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                      {cat.icon && renderMenuIcon(cat.icon, 18, cat.iconColor || cat.color)}
                      <span style={{ color: cat.color || '#ffffff' }}>{cat.title}</span>
                    </div>
                    <ChevronDown
                      size={16}
                      style={{
                        transform:
                          mobileExpandedCat === cat.id
                            ? 'rotate(180deg)'
                            : 'none',
                        transition: 'transform 0.2s',
                        color: '#4ade80'
                      }}
                    />
                  </button>

                  {mobileExpandedCat === cat.id && (
                    <div
                      style={{
                        padding: '0 0 14px 10px',
                        display: 'flex',
                        flexDirection: 'column',
                        gap: '12px'
                      }}
                    >
                      {cat.columns &&
                        cat.columns.map((col) => (
                          <div
                            key={col.id}
                            style={{
                              background: 'rgba(255,255,255,0.03)',
                              borderRadius: '12px',
                              padding: '12px',
                              border: `1px solid ${col.borderColor}`
                            }}
                          >
                            <div
                              style={{
                                marginBottom: col.items.length > 0 ? '8px' : '0',
                                paddingBottom: col.items.length > 0 ? '6px' : '0',
                                borderBottom:
                                  col.items.length > 0
                                    ? '1px solid rgba(255,255,255,0.08)'
                                    : 'none',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '8px'
                              }}
                            >
                              {col.icon && (
                                <div
                                  style={{
                                    width: '22px',
                                    height: '22px',
                                    borderRadius: '6px',
                                    backgroundColor: `${col.iconColor || col.color}22`,
                                    border: `1px solid ${col.iconColor || col.color}44`,
                                    color: col.iconColor || col.color,
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    flexShrink: 0
                                  }}
                                >
                                  {renderMenuIcon(col.icon, 14, col.iconColor || col.color)}
                                </div>
                              )}
                              <span
                                style={{
                                  fontWeight: 800,
                                  color: col.color,
                                  fontSize: '0.92rem'
                                }}
                              >
                                {col.title}
                              </span>
                            </div>
                            {col.items.length > 0 && (
                              <div
                                style={{
                                  display: 'grid',
                                  gridTemplateColumns: '1fr 1fr',
                                  gap: '6px'
                                }}
                              >
                                {col.items.map((sub, sIdx) => (
                                  <a
                                    key={sIdx}
                                    href={sub.href}
                                    onClick={(e) => {
                                      e.preventDefault();
                                      if (onNavigate) onNavigate(sub.href);
                                      setMobileMenuOpen(false);
                                    }}
                                    style={{
                                      color: 'rgba(255,255,255,0.85)',
                                      textDecoration: 'none',
                                      fontSize: '0.82rem',
                                      padding: '4px 6px',
                                      display: 'block'
                                    }}
                                  >
                                    <span>{sub.label}</span>
                                  </a>
                                ))}
                              </div>
                            )}
                          </div>
                        ))}
                    </div>
                  )}
                </>
              ) : (
                <a
                  href={cat.href}
                  onClick={(e) => {
                    if (cat.href && cat.href.startsWith('/')) {
                      e.preventDefault();
                      if (onNavigate) onNavigate(cat.href);
                    }
                    setMobileMenuOpen(false);
                  }}
                  style={{
                    fontSize: '1.05rem',
                    fontWeight: '600',
                    color: cat.color || '#ffffff',
                    textDecoration: 'none',
                    padding: '14px 0',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px'
                  }}
                >
                  {cat.icon && renderMenuIcon(cat.icon, 18, cat.iconColor || cat.color)}
                  <span>{cat.title}</span>
                </a>
              )}
            </div>
          ))}

          <div style={{ display: 'flex', gap: '10px', marginTop: '20px' }}>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenCalendar) {
                  onOpenCalendar();
                } else if (onNavigate) {
                  onNavigate('/retreat/sapkhoihanh');
                }
              }}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '12px 16px',
                borderRadius: '999px',
                background: 'rgba(255, 255, 255, 0.12)',
                color: '#ffffff',
                fontWeight: '700',
                fontSize: '0.88rem',
                border: '1px solid rgba(255, 255, 255, 0.2)',
                cursor: 'pointer'
              }}
            >
              <Calendar size={16} style={{ color: '#ffde59' }} />
              <span>Departure Calendar</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                if (onOpenBooking) onOpenBooking();
              }}
              style={{
                flex: 1,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '6px',
                padding: '12px 16px',
                borderRadius: '15px',
                background: 'linear-gradient(135deg, #561269 0%, #6f0478 100%)',
                color: '#ffffff',
                fontWeight: '800',
                fontSize: '0.88rem',
                border: '1px solid rgba(255, 222, 89, 0.45)',
                cursor: 'pointer'
              }}
            >
              Book &amp; Inquire
            </button>
          </div>
        </div>
      )}
    </>
  );
}
