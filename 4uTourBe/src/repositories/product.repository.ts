import { inject, Getter } from '@loopback/core';
import { DefaultCrudRepository, HasManyRepositoryFactory, repository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Product, ProductImage, ProductSpecification } from '../models';
import { ProductImageRepository } from './product-image.repository';
import { ProductSpecificationRepository } from './product-specification.repository';

export class ProductRepository extends DefaultCrudRepository<
  Product,
  typeof Product.prototype.id
> {
  public readonly productImages: HasManyRepositoryFactory<ProductImage, typeof Product.prototype.id>;
  public readonly productSpecifications: HasManyRepositoryFactory<ProductSpecification, typeof Product.prototype.id>;

  constructor(
    @inject('datasources.db') dataSource: DbDataSource,
    @repository.getter('ProductImageRepository') protected productImageRepoGetter: Getter<ProductImageRepository>,
    @repository.getter('ProductSpecificationRepository') protected productSpecRepoGetter: Getter<ProductSpecificationRepository>,
  ) {
    super(Product, dataSource);

    this.productImages = this.createHasManyRepositoryFactoryFor('productImages', productImageRepoGetter);
    this.registerInclusionResolver('productImages', this.productImages.inclusionResolver);

    this.productSpecifications = this.createHasManyRepositoryFactoryFor('productSpecifications', productSpecRepoGetter);
    this.registerInclusionResolver('productSpecifications', this.productSpecifications.inclusionResolver);
  }
}
