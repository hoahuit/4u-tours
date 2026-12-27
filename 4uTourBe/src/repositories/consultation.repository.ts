import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Consultation } from '../models';

export class ConsultationRepository extends DefaultCrudRepository<
  Consultation,
  typeof Consultation.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(Consultation, dataSource);
  }
}
