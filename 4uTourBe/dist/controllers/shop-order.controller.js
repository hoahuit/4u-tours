"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopOrderController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
const services_1 = require("../services");
let ShopOrderController = class ShopOrderController {
    constructor(shopOrderRepo, shopOrderItemRepo) {
        this.shopOrderRepo = shopOrderRepo;
        this.shopOrderItemRepo = shopOrderItemRepo;
    }
    async create(data) {
        const payload = { ...data };
        if (payload.id)
            delete payload.id;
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
        const savedItems = [];
        if (Array.isArray(rawItems) && rawItems.length > 0) {
            for (const item of rawItems) {
                if (!item || typeof item !== 'object')
                    continue;
                const itemPrice = Number(item.price) || 0;
                const itemQty = Number(item.quantity) || 1;
                const savedItem = await this.shopOrderItemRepo.create({
                    orderId: createdOrder.id,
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
        services_1.emailService.sendShopOrderNotification({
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
        return this.shopOrderRepo.findById(createdOrder.id, {
            include: [{ relation: 'items' }],
        });
    }
    async find(filter) {
        const finalFilter = {
            ...filter,
            include: [{ relation: 'items' }, ...(filter?.include || [])],
            order: filter?.order || ['id DESC'],
        };
        return this.shopOrderRepo.find(finalFilter);
    }
    async findById(id) {
        return this.shopOrderRepo.findById(id, {
            include: [{ relation: 'items' }],
        });
    }
    async updateById(id, data) {
        await this.shopOrderRepo.updateById(id, data);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.shopOrderItemRepo.deleteAll({ orderId: num });
            await this.shopOrderRepo.deleteById(num);
        }
    }
};
exports.ShopOrderController = ShopOrderController;
__decorate([
    (0, rest_1.post)('/shop-orders'),
    (0, rest_1.response)(200, {
        description: 'ShopOrder instance created',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: { type: 'object', additionalProperties: true },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ShopOrderController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/shop-orders'),
    (0, rest_1.response)(200, {
        description: 'Array of ShopOrders with items',
        content: {
            'application/json': {
                schema: { type: 'array', items: (0, rest_1.getModelSchemaRef)(models_1.ShopOrder) },
            },
        },
    }),
    __param(0, rest_1.param.filter(models_1.ShopOrder)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ShopOrderController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/shop-orders/{id}'),
    (0, rest_1.response)(200, {
        description: 'ShopOrder instance with items',
        content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.ShopOrder) } },
    }),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ShopOrderController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/shop-orders/{id}'),
    (0, rest_1.response)(204, { description: 'ShopOrder PATCH success' }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], ShopOrderController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/shop-orders/{id}'),
    (0, rest_1.response)(204, { description: 'ShopOrder DELETE success' }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ShopOrderController.prototype, "deleteById", null);
exports.ShopOrderController = ShopOrderController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.ShopOrderRepository)),
    __param(1, (0, repository_1.repository)(repositories_1.ShopOrderItemRepository)),
    __metadata("design:paramtypes", [repositories_1.ShopOrderRepository,
        repositories_1.ShopOrderItemRepository])
], ShopOrderController);
//# sourceMappingURL=shop-order.controller.js.map