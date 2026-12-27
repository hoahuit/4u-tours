import { Entity, model, property, belongsTo } from '@loopback/repository';
import { Tour } from './tour.model';

@model({
  settings: {
    strict: false,
    mysql: { table: 'TourItineraries' }, postgresql: { table: 'TourItineraries' },
  },
})
export class TourItinerary extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({ type: 'number', required: true, mysql: { columnName: 'tourId' }, postgresql: { columnName: 'tourId' } })
  tourId: number;

  @property({ type: 'number', required: true, mysql: { columnName: 'dayNumber' }, postgresql: { columnName: 'dayNumber' } })
  dayNumber: number;

  @property({ type: 'string', required: true })
  title: string;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  description?: string;

  @property({ type: 'string' })
  image?: string;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  activities?: string;

  @property({ type: 'string' })
  transport?: string;

  @property({ type: 'string' })
  attractions?: string;

  @property({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } })
  orderIndex?: number;

  constructor(data?: Partial<TourItinerary>) {
    super(data);
  }
}

export type TourItineraryWithRelations = TourItinerary;
