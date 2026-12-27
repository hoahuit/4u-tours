import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Promotion } from '../models';

export class PromotionRepository extends DefaultCrudRepository<Promotion, typeof Promotion.prototype.id> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(Promotion, dataSource);
  }
}
