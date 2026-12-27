import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    mysql: { table: 'CustomTourRequests' }, postgresql: { table: 'CustomTourRequests' },
    strict: false,
  },
})
export class CustomTourRequest extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'requestCode' }, postgresql: { columnName: 'requestCode' },
  })
  requestCode?: string;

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
  })
  destination?: string;

  @property({
    type: 'number',
    required: false,
    default: 3,
    mysql: { columnName: 'durationDays' }, postgresql: { columnName: 'durationDays' },
  })
  durationDays?: number;

  @property({
    type: 'number',
    required: false,
    default: 2,
    mysql: { columnName: 'numberOfGuests' }, postgresql: { columnName: 'numberOfGuests' },
  })
  numberOfGuests?: number;

  @property({
    type: 'number',
    required: false,
    mysql: { columnName: 'budgetPerPerson' }, postgresql: { columnName: 'budgetPerPerson' },
  })
  budgetPerPerson?: number;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'travelStyle' }, postgresql: { columnName: 'travelStyle' },
  })
  travelStyle?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'departureMonth' }, postgresql: { columnName: 'departureMonth' },
  })
  departureMonth?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'specialRequests' }, postgresql: { columnName: 'specialRequests' },
  })
  specialRequests?: string;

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

  constructor(data?: Partial<CustomTourRequest>) {
    super(data);
  }
}

export type CustomTourRequestWithRelations = CustomTourRequest;
