import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    mysql: { table: 'ShopOrderItems' }, postgresql: { table: 'ShopOrderItems' },
    strict: false,
  },
})
export class ShopOrderItem extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'number',
    required: true,
    mysql: { columnName: 'orderId' }, postgresql: { columnName: 'orderId' },
  })
  orderId?: number;

  @property({
    type: 'number',
    required: false,
    mysql: { columnName: 'productId' }, postgresql: { columnName: 'productId' },
  })
  productId?: number;

  @property({
    type: 'string',
    required: true,
    mysql: { columnName: 'productTitle' }, postgresql: { columnName: 'productTitle' },
  })
  productTitle?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'productSku' }, postgresql: { columnName: 'productSku' },
  })
  productSku?: string;

  @property({
    type: 'number',
    required: true,
    default: 0,
  })
  price: number;

  @property({
    type: 'number',
    required: true,
    default: 1,
  })
  quantity: number;

  @property({
    type: 'number',
    required: true,
    default: 0,
  })
  subtotal: number;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' },
  })
  heroImage?: string;

  constructor(data?: Partial<ShopOrderItem>) {
    super(data);
  }
}

export type ShopOrderItemWithRelations = ShopOrderItem;
