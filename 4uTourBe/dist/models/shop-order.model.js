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
Object.defineProperty(exports, "__esModule", { value: true });
exports.ShopOrder = void 0;
const repository_1 = require("@loopback/repository");
const shop_order_item_model_1 = require("./shop-order-item.model");
let ShopOrder = class ShopOrder extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.ShopOrder = ShopOrder;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], ShopOrder.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'orderCode' }, postgresql: { columnName: 'orderCode' },
    }),
    __metadata("design:type", String)
], ShopOrder.prototype, "orderCode", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerName' }, postgresql: { columnName: 'customerName' },
    }),
    __metadata("design:type", String)
], ShopOrder.prototype, "customerName", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerPhone' }, postgresql: { columnName: 'customerPhone' },
    }),
    __metadata("design:type", String)
], ShopOrder.prototype, "customerPhone", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'customerEmail' }, postgresql: { columnName: 'customerEmail' },
    }),
    __metadata("design:type", String)
], ShopOrder.prototype, "customerEmail", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'shippingAddress' }, postgresql: { columnName: 'shippingAddress' },
    }),
    __metadata("design:type", String)
], ShopOrder.prototype, "shippingAddress", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        default: 'COD',
        mysql: { columnName: 'paymentMethod' }, postgresql: { columnName: 'paymentMethod' },
    }),
    __metadata("design:type", String)
], ShopOrder.prototype, "paymentMethod", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'orderNotes' }, postgresql: { columnName: 'orderNotes' },
    }),
    __metadata("design:type", String)
], ShopOrder.prototype, "orderNotes", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: true,
        default: 0,
        mysql: { columnName: 'totalAmount' }, postgresql: { columnName: 'totalAmount' },
    }),
    __metadata("design:type", Number)
], ShopOrder.prototype, "totalAmount", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: false,
        default: 0,
        mysql: { columnName: 'shippingFee' }, postgresql: { columnName: 'shippingFee' },
    }),
    __metadata("design:type", Number)
], ShopOrder.prototype, "shippingFee", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        default: 'Chờ xác nhận',
    }),
    __metadata("design:type", String)
], ShopOrder.prototype, "status", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        defaultFn: 'now',
        mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' },
    }),
    __metadata("design:type", String)
], ShopOrder.prototype, "createdAt", void 0);
__decorate([
    (0, repository_1.hasMany)(() => shop_order_item_model_1.ShopOrderItem, { keyTo: 'orderId' }),
    __metadata("design:type", Array)
], ShopOrder.prototype, "items", void 0);
exports.ShopOrder = ShopOrder = __decorate([
    (0, repository_1.model)({
        settings: {
            mysql: { table: 'ShopOrders' }, postgresql: { table: 'ShopOrders' },
            strict: false,
        },
    }),
    __metadata("design:paramtypes", [Object])
], ShopOrder);
//# sourceMappingURL=shop-order.model.js.map