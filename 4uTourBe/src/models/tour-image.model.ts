import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    strict: false,
    mysql: { table: 'TourImages' }, postgresql: { table: 'TourImages' },
  },
})
export class TourImage extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({ type: 'number', required: true, mysql: { columnName: 'tourId' }, postgresql: { columnName: 'tourId' } })
  tourId: number;

  @property({ type: 'string', required: true, mysql: { columnName: 'imageUrl' }, postgresql: { columnName: 'imageUrl' } })
  imageUrl: string;

  @property({ type: 'string' })
  caption?: string;

  @property({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } })
  orderIndex?: number;

  constructor(data?: Partial<TourImage>) {
    super(data);
  }
}

export type TourImageWithRelations = TourImage;
