import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { TourImage } from '../models';

export class TourImageRepository extends DefaultCrudRepository<
  TourImage,
  typeof TourImage.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(TourImage, dataSource);
  }
}
