import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Service } from '../models';

export class ServiceRepository extends DefaultCrudRepository<Service, typeof Service.prototype.id> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(Service, dataSource);
  }
}
