import { Entity, model, property, hasMany } from '@loopback/repository';
import { ShopOrderItem } from './shop-order-item.model';

@model({
  settings: {
    mysql: { table: 'ShopOrders' }, postgresql: { table: 'ShopOrders' },
    strict: false,
  },
})
export class ShopOrder extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'orderCode' }, postgresql: { columnName: 'orderCode' },
  })
  orderCode?: string;

  @property({
    type: 'string',
    required: true,
    mysql: { columnName: 'customerName' }, postgresql: { columnName: 'customerName' },
  })
  customerName?: string;

  @property({
    type: 'string',
    required: true,
    mysql: { columnName: 'customerPhone' }, postgresql: { columnName: 'customerPhone' },
  })
  customerPhone?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'customerEmail' }, postgresql: { columnName: 'customerEmail' },
  })
  customerEmail?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'shippingAddress' }, postgresql: { columnName: 'shippingAddress' },
  })
  shippingAddress?: string;

  @property({
    type: 'string',
    default: 'COD',
    mysql: { columnName: 'paymentMethod' }, postgresql: { columnName: 'paymentMethod' },
  })
  paymentMethod?: string;

  @property({
    type: 'string',
    required: false,
    mysql: { columnName: 'orderNotes' }, postgresql: { columnName: 'orderNotes' },
  })
  orderNotes?: string;

  @property({
    type: 'number',
    required: true,
    default: 0,
    mysql: { columnName: 'totalAmount' }, postgresql: { columnName: 'totalAmount' },
  })
  totalAmount?: number;

  @property({
    type: 'number',
    required: false,
    default: 0,
    mysql: { columnName: 'shippingFee' }, postgresql: { columnName: 'shippingFee' },
  })
  shippingFee?: number;

  @property({
    type: 'string',
    default: 'Chờ xác nhận',
  })
  status?: string;

  @property({
    type: 'string',
    defaultFn: 'now',
    mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' },
  })
  createdAt?: string;

  @hasMany(() => ShopOrderItem, { keyTo: 'orderId' })
  items?: ShopOrderItem[];

  constructor(data?: Partial<ShopOrder>) {
    super(data);
  }
}

export type ShopOrderWithRelations = ShopOrder;
