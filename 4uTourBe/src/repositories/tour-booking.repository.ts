import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { TourBooking } from '../models';

export class TourBookingRepository extends DefaultCrudRepository<
  TourBooking,
  typeof TourBooking.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(TourBooking, dataSource);
  }
}
