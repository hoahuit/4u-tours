import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    strict: false,
    mysql: { table: 'TourFaqs' }, postgresql: { table: 'TourFaqs' },
  },
})
export class TourFaq extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({ type: 'number', required: true, mysql: { columnName: 'tourId' }, postgresql: { columnName: 'tourId' } })
  tourId: number;

  @property({ type: 'string', required: true, mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  question: string;

  @property({ type: 'string', required: true, mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  answer: string;

  @property({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } })
  orderIndex?: number;

  constructor(data?: Partial<TourFaq>) {
    super(data);
  }
}

export type TourFaqWithRelations = TourFaq;
