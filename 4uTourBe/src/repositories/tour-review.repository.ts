import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { TourReview } from '../models';

export class TourReviewRepository extends DefaultCrudRepository<
  TourReview,
  typeof TourReview.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(TourReview, dataSource);
  }
}
