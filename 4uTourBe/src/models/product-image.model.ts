import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    strict: false,
    mysql: { table: 'ProductImages' }, postgresql: { table: 'ProductImages' },
  },
})
export class ProductImage extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({ type: 'number', required: true, mysql: { columnName: 'productId' }, postgresql: { columnName: 'productId' } })
  productId: number;

  @property({ type: 'string', required: true, mysql: { columnName: 'imageUrl' }, postgresql: { columnName: 'imageUrl' } })
  imageUrl: string;

  @property({ type: 'string' })
  caption?: string;

  @property({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } })
  orderIndex?: number;

  constructor(data?: Partial<ProductImage>) {
    super(data);
  }
}

export type ProductImageWithRelations = ProductImage;
