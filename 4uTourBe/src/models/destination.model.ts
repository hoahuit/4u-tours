import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'Destinations' }, postgresql: { table: 'Destinations' } } })
export class Destination extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true })
  slug: string;

  @property({ type: 'string', required: true })
  name: string;

  @property({ type: 'string', required: true })
  country: string;

  @property({ type: 'string', required: true })
  region: string;

  @property({ type: 'string', mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' } })
  heroImage?: string;

  @property({ type: 'string' })
  overview?: string;

  constructor(data?: Partial<Destination>) {
    super(data);
  }
}
