import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { TourItinerary } from '../models';

export class TourItineraryRepository extends DefaultCrudRepository<
  TourItinerary,
  typeof TourItinerary.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(TourItinerary, dataSource);
  }
}
