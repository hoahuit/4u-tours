import { Entity, model, property, hasMany } from '@loopback/repository';
import { ProductImage } from './product-image.model';
import { ProductSpecification } from './product-specification.model';

@model({
  settings: {
    strict: false,
    mysql: { table: 'Products' }, postgresql: { table: 'Products' },
  },
})
export class Product extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true })
  slug: string;

  @property({ type: 'string', required: true })
  title: string;

  @property({ type: 'string' })
  subtitle?: string;

  @property({ type: 'string', default: 'Trà & Thảo Mộc' })
  category: string;

  @property({ type: 'string' })
  sku?: string;

  @property({ type: 'number', required: true })
  price: number;

  @property({ type: 'number', mysql: { columnName: 'originalPrice' }, postgresql: { columnName: 'originalPrice' } })
  originalPrice?: number;

  @property({ type: 'number', default: 100 })
  stock?: number;

  @property({ type: 'string', required: true, mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' } })
  heroImage: string;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  description?: string;

  @property({ type: 'boolean', default: false, mysql: { columnName: 'isFeatured' }, postgresql: { columnName: 'isFeatured' } })
  isFeatured?: boolean;

  @property({ type: 'boolean', default: false, mysql: { columnName: 'isNewArrival' }, postgresql: { columnName: 'isNewArrival' } })
  isNewArrival?: boolean;

  @property({ type: 'boolean', default: false, mysql: { columnName: 'isBestSeller' }, postgresql: { columnName: 'isBestSeller' } })
  isBestSeller?: boolean;

  @property({ type: 'number', default: 5 })
  rating?: number;

  @property({ type: 'number', default: 0, mysql: { columnName: 'reviewsCount' }, postgresql: { columnName: 'reviewsCount' } })
  reviewsCount?: number;

  // Legacy stringify columns (backward compat during migration)
  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  gallery?: any;

  @property({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } })
  specifications?: any;

  // 1-N Relations
  @hasMany(() => ProductImage, { keyTo: 'productId' })
  productImages?: ProductImage[];

  @hasMany(() => ProductSpecification, { keyTo: 'productId' })
  productSpecifications?: ProductSpecification[];

  constructor(data?: Partial<Product>) {
    super(data);
  }
}

export type ProductWithRelations = Product & {
  productImages?: ProductImage[];
  productSpecifications?: ProductSpecification[];
};
