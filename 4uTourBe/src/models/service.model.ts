import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'Services' }, postgresql: { table: 'Services' } } })
export class Service extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true })
  slug: string;

  @property({ type: 'string', required: true })
  title: string;

  @property({ type: 'string' })
  subtitle?: string;

  @property({ type: 'string', mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' } })
  heroImage?: string;

  @property({ type: 'string', default: 'Heart', mysql: { columnName: 'iconName' }, postgresql: { columnName: 'iconName' } })
  iconName?: string;

  @property({ type: 'string' })
  description?: string;

  constructor(data?: Partial<Service>) {
    super(data);
  }
}
