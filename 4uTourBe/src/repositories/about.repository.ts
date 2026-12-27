import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { About } from '../models';

export class AboutRepository extends DefaultCrudRepository<About, typeof About.prototype.id> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(About, dataSource);
  }
}
