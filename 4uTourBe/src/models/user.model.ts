import { Entity, model, property } from '@loopback/repository';

@model({ settings: { strict: false, mysql: { table: 'Users' }, postgresql: { table: 'Users' } } })
export class User extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true })
  username: string;

  @property({ type: 'string', required: true })
  email: string;

  @property({ type: 'string', required: true })
  password: string;

  @property({ type: 'string', required: true, mysql: { columnName: 'fullName' }, postgresql: { columnName: 'fullName' } })
  fullName: string;

  @property({ type: 'string', default: 'consultant' })
  role: string; // 'superadmin' | 'manager' | 'consultant' | 'editor'

  @property({ type: 'string' })
  avatar?: string;

  @property({ type: 'boolean', default: true, mysql: { columnName: 'isActive' }, postgresql: { columnName: 'isActive' } })
  isActive?: boolean;

  @property({ type: 'string', mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' } })
  createdAt?: string;

  @property({ type: 'string', mysql: { columnName: 'lastLoginAt' }, postgresql: { columnName: 'lastLoginAt' } })
  lastLoginAt?: string;

  constructor(data?: Partial<User>) {
    super(data);
  }
}

export interface UserRelations {
  // describe navigational properties here
}

export type UserWithRelations = User & UserRelations;
