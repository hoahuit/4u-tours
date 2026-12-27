import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'Promotions' }, postgresql: { table: 'Promotions' } } })
export class Promotion extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true })
  code: string;

  @property({ type: 'string', required: true })
  title: string;

  @property({ type: 'string' })
  subtitle?: string;

  @property({ type: 'string', required: true, mysql: { columnName: 'discountBadge' }, postgresql: { columnName: 'discountBadge' } })
  discountBadge: string;

  @property({ type: 'number', default: 0, mysql: { columnName: 'discountPercent' }, postgresql: { columnName: 'discountPercent' } })
  discountPercent?: number;

  @property({ type: 'string', required: true })
  category: string;

  @property({ type: 'string', required: true, mysql: { columnName: 'expiryDate' }, postgresql: { columnName: 'expiryDate' } })
  expiryDate: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'applicableTourSlugs' },
    postgresql: { columnName: 'applicableTourSlugs' },
  })
  applicableTourSlugs?: string;

  constructor(data?: Partial<Promotion>) {
    super(data);
  }
}
