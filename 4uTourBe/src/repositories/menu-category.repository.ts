import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { MenuCategory, MenuCategoryWithRelations } from '../models';

export class MenuCategoryRepository extends DefaultCrudRepository<
  MenuCategory,
  typeof MenuCategory.prototype.id,
  MenuCategoryWithRelations
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(MenuCategory, dataSource);
  }
}
