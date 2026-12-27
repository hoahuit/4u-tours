import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'Testimonials' }, postgresql: { table: 'Testimonials' } } })
export class Testimonial extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', mysql: { columnName: 'customerName' }, postgresql: { columnName: 'customerName' } })
  customerName?: string;

  @property({ type: 'string' })
  occupation?: string;

  @property({ type: 'number', default: 5 })
  rating?: number;

  @property({ type: 'string', mysql: { columnName: 'visitedTour' }, postgresql: { columnName: 'visitedTour' } })
  visitedTour?: string;

  @property({ type: 'string' })
  comment?: string;

  @property({ type: 'string' })
  color?: string;

  constructor(data?: Partial<Testimonial>) {
    super(data);
  }
}
