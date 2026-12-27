import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Destination } from '../models';

export class DestinationRepository extends DefaultCrudRepository<Destination, typeof Destination.prototype.id> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(Destination, dataSource);
  }
}
