import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'About' }, postgresql: { table: 'About' } } })
export class About extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true, mysql: { columnName: 'companyName' }, postgresql: { columnName: 'companyName' } })
  companyName: string;

  @property({ type: 'string', required: true })
  tagline: string;

  @property({ type: 'string' })
  story?: string;

  @property({ type: 'string' })
  vision?: string;

  @property({ type: 'string' })
  mission?: string;

  constructor(data?: Partial<About>) {
    super(data);
  }
}
