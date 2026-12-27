import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'Partners' }, postgresql: { table: 'Partners' } } })
export class Partner extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true })
  name: string;

  @property({ type: 'string', required: true })
  category: string;

  @property({ type: 'string', mysql: { columnName: 'logoText' }, postgresql: { columnName: 'logoText' } })
  logoText?: string;

  constructor(data?: Partial<Partner>) {
    super(data);
  }
}
