import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { CustomTourRequest } from '../models';

export class CustomTourRequestRepository extends DefaultCrudRepository<
  CustomTourRequest,
  typeof CustomTourRequest.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(CustomTourRequest, dataSource);
  }
}
