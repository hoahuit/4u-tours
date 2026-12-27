import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    strict: false,
    mysql: { table: 'ProductSpecifications' }, postgresql: { table: 'ProductSpecifications' },
  },
})
export class ProductSpecification extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({ type: 'number', required: true, mysql: { columnName: 'productId' }, postgresql: { columnName: 'productId' } })
  productId: number;

  @property({ type: 'string', required: true, mysql: { columnName: 'specKey' }, postgresql: { columnName: 'specKey' } })
  specKey: string;

  @property({ type: 'string', required: true, mysql: { columnName: 'specValue' }, postgresql: { columnName: 'specValue' } })
  specValue: string;

  @property({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } })
  orderIndex?: number;

  constructor(data?: Partial<ProductSpecification>) {
    super(data);
  }
}

export type ProductSpecificationWithRelations = ProductSpecification;
