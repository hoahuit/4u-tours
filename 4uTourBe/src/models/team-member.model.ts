import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'TeamMembers' }, postgresql: { table: 'TeamMembers' } } })
export class TeamMember extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true })
  name: string;

  @property({ type: 'string', required: true })
  role: string;

  @property({ type: 'string' })
  department?: string;

  @property({ type: 'string' })
  portrait?: string;

  @property({ type: 'string' })
  bio?: string;

  constructor(data?: Partial<TeamMember>) {
    super(data);
  }
}
