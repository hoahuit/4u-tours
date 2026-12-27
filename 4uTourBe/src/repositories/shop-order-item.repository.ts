import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { ShopOrderItem } from '../models';

export class ShopOrderItemRepository extends DefaultCrudRepository<
  ShopOrderItem,
  typeof ShopOrderItem.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(ShopOrderItem, dataSource);
  }
}
