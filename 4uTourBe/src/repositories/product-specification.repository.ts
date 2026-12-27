import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { ProductSpecification } from '../models';

export class ProductSpecificationRepository extends DefaultCrudRepository<
  ProductSpecification,
  typeof ProductSpecification.prototype.id
> {
  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
  ) {
    super(ProductSpecification, dataSource);
  }
}
