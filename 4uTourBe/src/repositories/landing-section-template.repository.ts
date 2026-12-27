import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { LandingSectionTemplate } from '../models';

export class LandingSectionTemplateRepository extends DefaultCrudRepository<
  LandingSectionTemplate,
  typeof LandingSectionTemplate.prototype.id
> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(LandingSectionTemplate, dataSource);
  }
}
