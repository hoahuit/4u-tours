import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    mysql: { table: 'Bookings' }, postgresql: { table: 'Bookings' }
  }
})
export class Booking extends Entity {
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
    required: false,
    mysql: { columnName: 'customerEmail' }, postgresql: { columnName: 'customerEmail' },
  })
  customerEmail?: string;

  @property({
    type: 'string',
    required: true,
    mysql: { columnName: 'customerPhone' }, postgresql: { columnName: 'customerPhone' },
  })
  customerPhone?: string;

  @property({
    type: 'string',
    required: false,
    default: 'Sáng (8h - 12h)',
    mysql: { columnName: 'preferredCallTime' }, postgresql: { columnName: 'preferredCallTime' },
  })
  preferredCallTime?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'tourName' }, postgresql: { columnName: 'tourName' },
  })
  tourName?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'travelDate' }, postgresql: { columnName: 'travelDate' },
  })
  travelDate?: string;

  @property({
    type: 'number',
    default: 1,
    mysql: { columnName: 'guestsCount' }, postgresql: { columnName: 'guestsCount' },
  })
  guestsCount?: number;

  @property({
    type: 'number',
    required: false,
  })
  amount?: number;

  @property({
    type: 'string',
    default: 'Chưa tư vấn',
  })
  status?: string;

  @property({
    type: 'string',
    defaultFn: 'now',
    mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' },
  })
  createdAt?: string;

  constructor(data?: Partial<Booking>) {
    super(data);
  }
}

export type BookingWithRelations = Booking;

