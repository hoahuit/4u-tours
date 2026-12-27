import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { TourFaq } from '../models';

export class TourFaqRepository extends DefaultCrudRepository<
  TourFaq,
  typeof TourFaq.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(TourFaq, dataSource);
  }
}
