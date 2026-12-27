import { Entity, model, property, hasMany } from '@loopback/repository';
import { TourItinerary } from './tour-itinerary.model';
import { TourDepartureDate } from './tour-departure-date.model';
import { TourFaq } from './tour-faq.model';
import { TourReview } from './tour-review.model';
import { TourImage } from './tour-image.model';
import { TourCategoryMapping } from './tour-category-mapping.model';

@model({
  settings: {
    strict: false,
    mysql: { table: 'Tours' }, postgresql: { table: 'Tours' },
  },
})
export class Tour extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({ type: 'string', required: true })
  slug: string;

  @property({ type: 'string', required: true })
  title: string;

  @property({ type: 'string' })
  subtitle?: string;

  @property({ type: 'string', required: true })
  category: string;

  @property({ type: 'string', default: 'Việt Nam' })
  country: string;

  @property({ type: 'string', required: true })
  city: string;

  @property({ type: 'string', required: true })
  duration: string;

  @property({ type: 'number', default: 3, mysql: { columnName: 'durationDays' }, postgresql: { columnName: 'durationDays' } })
  durationDays: number;

  @property({ type: 'string' })
  airline?: string;

  @property({ type: 'string' })
  hotel?: string;

  @property({ type: 'string' })
  transportation?: string;

  @property({ type: 'number', required: true })
  price: number;

  @property({ type: 'number', mysql: { columnName: 'originalPrice' }, postgresql: { columnName: 'originalPrice' } })
  originalPrice?: number;

  @property({ type: 'number', mysql: { columnName: 'childPrice' }, postgresql: { columnName: 'childPrice' } })
  childPrice?: number;

  @property({ type: 'number', mysql: { columnName: 'infantPrice' }, postgresql: { columnName: 'infantPrice' } })
  infantPrice?: number;

  // Pricing Formula Fields (Danny @260825)
  @property({ type: 'number', default: 0 })
  cost?: number;

  @property({ type: 'number', default: 0, mysql: { columnName: 'marginPercent' }, postgresql: { columnName: 'marginPercent' } })
  marginPercent?: number;

  @property({ type: 'number', default: 0, mysql: { columnName: 'promotionPercent' }, postgresql: { columnName: 'promotionPercent' } })
  promotionPercent?: number;

  @property({ type: 'number', default: 0, mysql: { columnName: 'group3Percent' }, postgresql: { columnName: 'group3Percent' } })
  group3Percent?: number;

  @property({ type: 'number', default: 0, mysql: { columnName: 'group5Percent' }, postgresql: { columnName: 'group5Percent' } })
  group5Percent?: number;

  @property({ type: 'number', default: 0, mysql: { columnName: 'childDiscountPercent' }, postgresql: { columnName: 'childDiscountPercent' } })
  childDiscountPercent?: number;

  @property({ type: 'number', default: 0, mysql: { columnName: 'infantDiscountPercent' }, postgresql: { columnName: 'infantDiscountPercent' } })
  infantDiscountPercent?: number;

  @property({ type: 'number', default: 8, mysql: { columnName: 'vatPercent' }, postgresql: { columnName: 'vatPercent' } })
  vatPercent?: number;

  @property({ type: 'string', mysql: { columnName: 'adultNote', dataType: 'text'  }, postgresql: { columnName: 'adultNote', dataType: 'text'  } })
  adultNote?: string;

  @property({ type: 'string', mysql: { columnName: 'childNote', dataType: 'text'  }, postgresql: { columnName: 'childNote', dataType: 'text'  } })
  childNote?: string;

  @property({ type: 'string', mysql: { columnName: 'infantNote', dataType: 'text'  }, postgresql: { columnName: 'infantNote', dataType: 'text'  } })
  infantNote?: string;

  @property({ type: 'string', mysql: { columnName: 'bookingPolicyNotes', dataType: 'text'  }, postgresql: { columnName: 'bookingPolicyNotes', dataType: 'text'  } })
  bookingPolicyNotes?: string;

  @property({ type: 'number', default: 5 })
  rating?: number;

  @property({ type: 'number', default: 0, mysql: { columnName: 'reviewsCount' }, postgresql: { columnName: 'reviewsCount' } })
  reviewsCount?: number;

  @property({ type: 'boolean', default: false, mysql: { columnName: 'isHot' }, postgresql: { columnName: 'isHot' } })
  isHot?: boolean;

  @property({ type: 'boolean', default: false, mysql: { columnName: 'isFeatured' }, postgresql: { columnName: 'isFeatured' } })
  isFeatured?: boolean;

  @property({ type: 'boolean', default: false, mysql: { columnName: 'isExclusive' }, postgresql: { columnName: 'isExclusive' } })
  isExclusive?: boolean;

  @property({ type: 'boolean', default: false, mysql: { columnName: 'isCustomer' }, postgresql: { columnName: 'isCustomer' } })
  isCustomer?: boolean;

  @property({ type: 'boolean', default: true, mysql: { columnName: 'isAdminApproved' }, postgresql: { columnName: 'isAdminApproved' } })
  isAdminApproved?: boolean;

  @property({ type: 'string', mysql: { columnName: 'seriesType' }, postgresql: { columnName: 'seriesType' } })
  seriesType?: string;

  @property({ type: 'string', required: true, mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' } })
  heroImage: string;

  @property({ type: 'string', mysql: { columnName: 'destinationMap' }, postgresql: { columnName: 'destinationMap' } })
  destinationMap?: string;

  @property({ type: 'string', mysql: { columnName: 'landingSectionTemplateId' }, postgresql: { columnName: 'landingSectionTemplateId' } })
  landingSectionTemplateId?: string;

  // Simple text list fields — stored as JSON string in NVARCHAR(MAX), parsed at API layer
  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  highlights?: any;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  included?: any;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  excluded?: any;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  notes?: any;

  @property({ type: 'string', mysql: { columnName: 'travelTips', dataType: 'text'  }, postgresql: { columnName: 'travelTips', dataType: 'text'  } })
  travelTips?: any;

  @property({ type: 'string', mysql: { columnName: 'recommendedProductIds', dataType: 'text' }, postgresql: { columnName: 'recommendedProductIds', dataType: 'text' } })
  recommendedProductIds?: any;

  @property({ type: 'number', mysql: { columnName: 'addonDiscountPercent' }, postgresql: { columnName: 'addonDiscountPercent' } })
  addonDiscountPercent?: number;

  // Legacy stringify columns (backward compat during migration phase)
  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  categories?: any;

  @property({ type: 'string', mysql: { columnName: 'departureDates', dataType: 'text'  }, postgresql: { columnName: 'departureDates', dataType: 'text'  } })
  departureDates?: any;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  itinerary?: any;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  gallery?: any;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  faq?: any;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  reviews?: any;

  // 1-N Relations
  @hasMany(() => TourItinerary, { keyTo: 'tourId' })
  tourItineraries?: TourItinerary[];

  @hasMany(() => TourDepartureDate, { keyTo: 'tourId' })
  tourDepartureDates?: TourDepartureDate[];

  @hasMany(() => TourFaq, { keyTo: 'tourId' })
  tourFaqs?: TourFaq[];

  @hasMany(() => TourReview, { keyTo: 'tourId' })
  tourReviews?: TourReview[];

  @hasMany(() => TourImage, { keyTo: 'tourId' })
  tourImages?: TourImage[];

  @hasMany(() => TourCategoryMapping, { keyTo: 'tourId' })
  tourCategoryMappings?: TourCategoryMapping[];

  constructor(data?: Partial<Tour>) {
    super(data);
  }
}

export type TourWithRelations = Tour & {
  tourItineraries?: TourItinerary[];
  tourDepartureDates?: TourDepartureDate[];
  tourFaqs?: TourFaq[];
  tourReviews?: TourReview[];
  tourImages?: TourImage[];
  tourCategoryMappings?: TourCategoryMapping[];
};
