import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { TourCategoryMapping } from '../models';

export class TourCategoryMappingRepository extends DefaultCrudRepository<
  TourCategoryMapping,
  typeof TourCategoryMapping.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(TourCategoryMapping, dataSource);
  }
}
