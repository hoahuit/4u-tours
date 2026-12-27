import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    mysql: { table: 'TourBookings' }, postgresql: { table: 'TourBookings' },
    strict: false,
  },
})
export class TourBooking extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'bookingCode' }, postgresql: { columnName: 'bookingCode' },
  })
  bookingCode?: string;

  @property({
    type: 'string',
    required: true,
    mysql: { columnName: 'customerName' }, postgresql: { columnName: 'customerName' },
  })
  customerName?: string;

  @property({
    type: 'string',
    required: true,
    mysql: { columnName: 'customerPhone' }, postgresql: { columnName: 'customerPhone' },
  })
  customerPhone?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'customerEmail' }, postgresql: { columnName: 'customerEmail' },
  })
  customerEmail?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'shippingAddress' }, postgresql: { columnName: 'shippingAddress' },
  })
  shippingAddress?: string;

  @property({
    type: 'string',
    required: true,
    mysql: { columnName: 'tourTitle' }, postgresql: { columnName: 'tourTitle' },
  })
  tourTitle?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'tourSlug' }, postgresql: { columnName: 'tourSlug' },
  })
  tourSlug?: string;

  @property({
    type: 'number',
    default: 0,
    mysql: { columnName: 'tourPrice' }, postgresql: { columnName: 'tourPrice' },
  })
  tourPrice?: number;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'departureDate' }, postgresql: { columnName: 'departureDate' },
  })
  departureDate?: string;

  @property({
    type: 'number',
    default: 1,
    mysql: { columnName: 'numberOfGuests' }, postgresql: { columnName: 'numberOfGuests' },
  })
  numberOfGuests?: number;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'addonItemsJson' }, postgresql: { columnName: 'addonItemsJson' },
  })
  addonItemsJson?: string;

  @property({
    type: 'number',
    default: 0,
    mysql: { columnName: 'totalAmount' }, postgresql: { columnName: 'totalAmount' },
  })
  totalAmount?: number;

  @property({
    type: 'string',
    default: 'Chuyển khoản QR',
    mysql: { columnName: 'paymentMethod' }, postgresql: { columnName: 'paymentMethod' },
  })
  paymentMethod?: string;

  @property({
    type: 'string',
    required: false,
  })
  notes?: string;

  @property({
    type: 'string',
    default: 'Chờ xác nhận',
  })
  status?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' },
  })
  createdAt?: string;

  constructor(data?: Partial<TourBooking>) {
    super(data);
  }
}

export type TourBookingWithRelations = TourBooking;
