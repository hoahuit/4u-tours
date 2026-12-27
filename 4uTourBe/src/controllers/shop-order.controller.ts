import { repository, Filter } from '@loopback/repository';
import { post, param, get, getModelSchemaRef, patch, del, requestBody, response } from '@loopback/rest';
import { ShopOrder } from '../models';
import { ShopOrderRepository, ShopOrderItemRepository } from '../repositories';
import { emailService } from '../services';

export class ShopOrderController {
  constructor(
    @repository(ShopOrderRepository)
    public shopOrderRepo: ShopOrderRepository,
    @repository(ShopOrderItemRepository)
    public shopOrderItemRepo: ShopOrderItemRepository,
  ) {}

  @post('/shop-orders')
  @response(200, {
    description: 'ShopOrder instance created',
    content: { 'application/json': { schema: { type: 'object' } } },
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: { type: 'object', additionalProperties: true },
        },
      },
    })
    data: any,
  ): Promise<ShopOrder> {
    const payload: any = { ...data };
    if (payload.id) delete payload.id;

    const rawItems = payload.items || [];
    delete payload.items;

    payload.orderCode = payload.orderCode || `ORD-${Date.now().toString().slice(-6)}`;
    payload.customerName = (payload.customerName || payload.name || 'Khách mua hàng').toString().trim();
    payload.customerPhone = (payload.customerPhone || payload.phone || 'Chưa cung cấp').toString().trim();
    payload.shippingAddress = (payload.shippingAddress || payload.address || '').toString().trim();
    payload.paymentMethod = payload.paymentMethod || 'COD';
    payload.status = payload.status || 'Chờ xác nhận';
    payload.totalAmount = Number(payload.totalAmount) || 0;
    payload.shippingFee = Number(payload.shippingFee) || 0;

    const createdOrder = await this.shopOrderRepo.create(payload);

    const savedItems: any[] = [];
    if (Array.isArray(rawItems) && rawItems.length > 0) {
      for (const item of rawItems) {
        if (!item || typeof item !== 'object') continue;
        const itemPrice = Number(item.price) || 0;
        const itemQty = Number(item.quantity) || 1;
        const savedItem = await this.shopOrderItemRepo.create({
          orderId: createdOrder.id!,
          productId: item.productId ? Number(item.productId) : undefined,
          productTitle: String(item.productTitle || item.title || item.name || 'Sản phẩm'),
          productSku: item.productSku || item.sku || '',
          price: itemPrice,
          quantity: itemQty,
          subtotal: Number(item.subtotal) || (itemPrice * itemQty),
          heroImage: item.heroImage || item.image || '',
        });
        savedItems.push(savedItem);
      }
    }

    const targetCustomerEmail = (createdOrder.customerEmail || payload.customerEmail || payload.email || '').toString().trim();
    console.log(`[ShopOrderController] Dispatching shop order email to customer: "${targetCustomerEmail}"`);

    // Gửi email xác nhận đơn hàng cho khách & báo đơn cho Admin
    emailService.sendShopOrderNotification({
      orderCode: createdOrder.orderCode || payload.orderCode,
      customerName: createdOrder.customerName || payload.customerName,
      customerPhone: createdOrder.customerPhone || payload.customerPhone,
      customerEmail: targetCustomerEmail,
      shippingAddress: createdOrder.shippingAddress || payload.shippingAddress || '',
      paymentMethod: createdOrder.paymentMethod || payload.paymentMethod,
      orderNotes: createdOrder.orderNotes || payload.orderNotes,
      totalAmount: createdOrder.totalAmount || payload.totalAmount,
      shippingFee: createdOrder.shippingFee || payload.shippingFee,
      items: savedItems.map(i => ({
        productTitle: i.productTitle,
        productSku: i.productSku,
        price: i.price,
        quantity: i.quantity,
        subtotal: i.subtotal,
      })),
    }).catch(err => {
      console.error('[ShopOrderController] Email dispatch error:', err?.message || err);
    });

    return this.shopOrderRepo.findById(createdOrder.id!, {
      include: [{ relation: 'items' }],
    });
  }


  @get('/shop-orders')
  @response(200, {
    description: 'Array of ShopOrders with items',
    content: {
      'application/json': {
        schema: { type: 'array', items: getModelSchemaRef(ShopOrder) },
      },
    },
  })
  async find(
    @param.filter(ShopOrder) filter?: Filter<ShopOrder>,
  ): Promise<ShopOrder[]> {
    const finalFilter: Filter<ShopOrder> = {
      ...filter,
      include: [{ relation: 'items' }, ...(filter?.include || [])],
      order: filter?.order || ['id DESC'],
    };
    return this.shopOrderRepo.find(finalFilter);
  }

  @get('/shop-orders/{id}')
  @response(200, {
    description: 'ShopOrder instance with items',
    content: { 'application/json': { schema: getModelSchemaRef(ShopOrder) } },
  })
  async findById(@param.path.number('id') id: number): Promise<ShopOrder> {
    return this.shopOrderRepo.findById(id, {
      include: [{ relation: 'items' }],
    });
  }

  @patch('/shop-orders/{id}')
  @response(204, { description: 'ShopOrder PATCH success' })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody() data: Partial<ShopOrder>,
  ): Promise<void> {
    await this.shopOrderRepo.updateById(id, data);
  }

  @del('/shop-orders/{id}')
  @response(204, { description: 'ShopOrder DELETE success' })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.shopOrderItemRepo.deleteAll({ orderId: num });
      await this.shopOrderRepo.deleteById(num);
    }
  }
}
