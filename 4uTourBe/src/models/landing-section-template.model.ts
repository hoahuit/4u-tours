import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'LandingSectionTemplates' }, postgresql: { table: 'LandingSectionTemplates' } } })
export class LandingSectionTemplate extends Entity {
  @property({ type: 'string', id: true, required: true })
  id: string;

  @property({ type: 'string', required: true })
  name: string;

  @property({ type: 'string' })
  description?: string;

  @property({ type: 'boolean', default: false, mysql: { columnName: 'isDefault' }, postgresql: { columnName: 'isDefault' } })
  isDefault?: boolean;

  @property({ type: 'string', default: 'active' })
  status?: string;

  @property({ type: 'string', required: true })
  data: string;

  @property({ type: 'string', mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' } })
  createdAt?: string;

  @property({ type: 'string', mysql: { columnName: 'updatedAt' }, postgresql: { columnName: 'updatedAt' } })
  updatedAt?: string;

  constructor(data?: Partial<LandingSectionTemplate>) {
    super(data);
  }
}
