import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    strict: false,
    mysql: { table: 'TourDepartureDates' }, postgresql: { table: 'TourDepartureDates' },
  },
})
export class TourDepartureDate extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({ type: 'number', required: true, mysql: { columnName: 'tourId' }, postgresql: { columnName: 'tourId' } })
  tourId: number;

  @property({ type: 'string', required: true, mysql: { columnName: 'departureDate' }, postgresql: { columnName: 'departureDate' } })
  departureDate: string;

  @property({ type: 'number', default: 0, mysql: { columnName: 'availableSeats' }, postgresql: { columnName: 'availableSeats' } })
  availableSeats?: number;

  @property({ type: 'string', default: 'available' })
  status?: string;

  @property({ type: 'number', mysql: { columnName: 'priceOverride' }, postgresql: { columnName: 'priceOverride' } })
  priceOverride?: number;

  @property({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } })
  orderIndex?: number;

  constructor(data?: Partial<TourDepartureDate>) {
    super(data);
  }
}

export type TourDepartureDateWithRelations = TourDepartureDate;
