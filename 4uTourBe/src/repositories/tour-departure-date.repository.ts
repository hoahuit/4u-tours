import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { TourDepartureDate } from '../models';

export class TourDepartureDateRepository extends DefaultCrudRepository<
  TourDepartureDate,
  typeof TourDepartureDate.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(TourDepartureDate, dataSource);
  }
}
