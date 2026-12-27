import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { TeamMember } from '../models';

export class TeamMemberRepository extends DefaultCrudRepository<TeamMember, typeof TeamMember.prototype.id> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(TeamMember, dataSource);
  }
}
