import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Partner } from '../models';

export class PartnerRepository extends DefaultCrudRepository<Partner, typeof Partner.prototype.id> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(Partner, dataSource);
  }
}
