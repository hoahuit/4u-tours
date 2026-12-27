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
exports.ShopOrderItem = void 0;
const repository_1 = require("@loopback/repository");
let ShopOrderItem = class ShopOrderItem extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.ShopOrderItem = ShopOrderItem;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], ShopOrderItem.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: true,
        mysql: { columnName: 'orderId' }, postgresql: { columnName: 'orderId' },
    }),
    __metadata("design:type", Number)
], ShopOrderItem.prototype, "orderId", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: false,
        mysql: { columnName: 'productId' }, postgresql: { columnName: 'productId' },
    }),
    __metadata("design:type", Number)
], ShopOrderItem.prototype, "productId", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'productTitle' }, postgresql: { columnName: 'productTitle' },
    }),
    __metadata("design:type", String)
], ShopOrderItem.prototype, "productTitle", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'productSku' }, postgresql: { columnName: 'productSku' },
    }),
    __metadata("design:type", String)
], ShopOrderItem.prototype, "productSku", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: true,
        default: 0,
    }),
    __metadata("design:type", Number)
], ShopOrderItem.prototype, "price", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: true,
        default: 1,
    }),
    __metadata("design:type", Number)
], ShopOrderItem.prototype, "quantity", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: true,
        default: 0,
    }),
    __metadata("design:type", Number)
], ShopOrderItem.prototype, "subtotal", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' },
    }),
    __metadata("design:type", String)
], ShopOrderItem.prototype, "heroImage", void 0);
exports.ShopOrderItem = ShopOrderItem = __decorate([
    (0, repository_1.model)({
        settings: {
            mysql: { table: 'ShopOrderItems' }, postgresql: { table: 'ShopOrderItems' },
            strict: false,
        },
    }),
    __metadata("design:paramtypes", [Object])
], ShopOrderItem);
//# sourceMappingURL=shop-order-item.model.js.map