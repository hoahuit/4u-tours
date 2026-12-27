import { inject, Getter } from '@loopback/core';
import { DefaultCrudRepository, HasManyRepositoryFactory, repository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { ShopOrder, ShopOrderItem } from '../models';
import { ShopOrderItemRepository } from './shop-order-item.repository';

export class ShopOrderRepository extends DefaultCrudRepository<
  ShopOrder,
  typeof ShopOrder.prototype.id
> {
  public readonly items: HasManyRepositoryFactory<ShopOrderItem, typeof ShopOrder.prototype.id>;

  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
    @repository.getter('ShopOrderItemRepository') protected shopOrderItemRepoGetter: Getter<ShopOrderItemRepository>,
  ) {
    super(ShopOrder, dataSource);

    this.items = this.createHasManyRepositoryFactoryFor('items', shopOrderItemRepoGetter);
    this.registerInclusionResolver('items', this.items.inclusionResolver);
  }
}
