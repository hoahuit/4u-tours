import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'Settings' }, postgresql: { table: 'Settings' } } })
export class Setting extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', mysql: { columnName: 'paypalClientId' }, postgresql: { columnName: 'paypalClientId' } })
  paypalClientId?: string;

  @property({ type: 'string', mysql: { columnName: 'supportHotline' }, postgresql: { columnName: 'supportHotline' } })
  supportHotline?: string;

  @property({ type: 'string', mysql: { columnName: 'adminEmail' }, postgresql: { columnName: 'adminEmail' } })
  adminEmail?: string;

  @property({ type: 'string', mysql: { columnName: 'seoTitle' }, postgresql: { columnName: 'seoTitle' } })
  seoTitle?: string;

  @property({ type: 'string', mysql: { columnName: 'seoDescription' }, postgresql: { columnName: 'seoDescription' } })
  seoDescription?: string;

  constructor(data?: Partial<Setting>) {
    super(data);
  }
}
