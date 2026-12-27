import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    mysql: { table: 'Consultations' }, postgresql: { table: 'Consultations' },
    strict: false,
  },
})
export class Consultation extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: true,
    mysql: { columnName: 'customerName' }, postgresql: { columnName: 'customerName' },
  })
  customerName?: string;

  @property({
    type: 'string',
    required: true,
    mysql: { columnName: 'customerPhone' }, postgresql: { columnName: 'customerPhone' },
  })
  customerPhone?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'customerEmail' }, postgresql: { columnName: 'customerEmail' },
  })
  customerEmail?: string;

  @property({
    type: 'string',
    required: false,
    default: 'Sáng (8h - 12h)',
    mysql: { columnName: 'preferredCallTime' }, postgresql: { columnName: 'preferredCallTime' },
  })
  preferredCallTime?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'tourName' }, postgresql: { columnName: 'tourName' },
  })
  tourName?: string;

  @property({
    type: 'string',
    required: false,
  })
  note?: string;

  @property({
    type: 'string',
    default: 'Chưa tư vấn',
  })
  status?: string;

  @property({
    type: 'string',
    defaultFn: 'now',
    mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' },
  })
  createdAt?: string;

  constructor(data?: Partial<Consultation>) {
    super(data);
  }
}

export type ConsultationWithRelations = Consultation;
