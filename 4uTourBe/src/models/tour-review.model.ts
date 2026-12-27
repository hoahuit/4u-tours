import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    strict: false,
    mysql: { table: 'TourReviews' }, postgresql: { table: 'TourReviews' },
  },
})
export class TourReview extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({ type: 'number', required: true, mysql: { columnName: 'tourId' }, postgresql: { columnName: 'tourId' } })
  tourId: number;

  @property({ type: 'string', required: true, mysql: { columnName: 'authorName' }, postgresql: { columnName: 'authorName' } })
  authorName: string;

  @property({ type: 'number', default: 5 })
  rating?: number;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  comment?: string;

  @property({ type: 'string' })
  avatar?: string;

  @property({ type: 'string', mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' } })
  createdAt?: string;

  @property({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } })
  orderIndex?: number;

  constructor(data?: Partial<TourReview>) {
    super(data);
  }
}

export type TourReviewWithRelations = TourReview;
