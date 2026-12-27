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
exports.Product = void 0;
const repository_1 = require("@loopback/repository");
const product_image_model_1 = require("./product-image.model");
const product_specification_model_1 = require("./product-specification.model");
let Product = class Product extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.Product = Product;
__decorate([
    (0, repository_1.property)({ type: 'number', id: true, generated: true }),
    __metadata("design:type", Number)
], Product.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Product.prototype, "slug", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Product.prototype, "title", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], Product.prototype, "subtitle", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', default: 'Trà & Thảo Mộc' }),
    __metadata("design:type", String)
], Product.prototype, "category", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], Product.prototype, "sku", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', required: true }),
    __metadata("design:type", Number)
], Product.prototype, "price", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', mysql: { columnName: 'originalPrice' }, postgresql: { columnName: 'originalPrice' } }),
    __metadata("design:type", Number)
], Product.prototype, "originalPrice", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 100 }),
    __metadata("design:type", Number)
], Product.prototype, "stock", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' } }),
    __metadata("design:type", String)
], Product.prototype, "heroImage", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", String)
], Product.prototype, "description", void 0);
__decorate([
    (0, repository_1.property)({ type: 'boolean', default: false, mysql: { columnName: 'isFeatured' }, postgresql: { columnName: 'isFeatured' } }),
    __metadata("design:type", Boolean)
], Product.prototype, "isFeatured", void 0);
__decorate([
    (0, repository_1.property)({ type: 'boolean', default: false, mysql: { columnName: 'isNewArrival' }, postgresql: { columnName: 'isNewArrival' } }),
    __metadata("design:type", Boolean)
], Product.prototype, "isNewArrival", void 0);
__decorate([
    (0, repository_1.property)({ type: 'boolean', default: false, mysql: { columnName: 'isBestSeller' }, postgresql: { columnName: 'isBestSeller' } }),
    __metadata("design:type", Boolean)
], Product.prototype, "isBestSeller", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 5 }),
    __metadata("design:type", Number)
], Product.prototype, "rating", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'reviewsCount' }, postgresql: { columnName: 'reviewsCount' } }),
    __metadata("design:type", Number)
], Product.prototype, "reviewsCount", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Product.prototype, "gallery", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", Object)
], Product.prototype, "specifications", void 0);
__decorate([
    (0, repository_1.hasMany)(() => product_image_model_1.ProductImage, { keyTo: 'productId' }),
    __metadata("design:type", Array)
], Product.prototype, "productImages", void 0);
__decorate([
    (0, repository_1.hasMany)(() => product_specification_model_1.ProductSpecification, { keyTo: 'productId' }),
    __metadata("design:type", Array)
], Product.prototype, "productSpecifications", void 0);
exports.Product = Product = __decorate([
    (0, repository_1.model)({
        settings: {
            strict: false,
            mysql: { table: 'Products' }, postgresql: { table: 'Products' },
        },
    }),
    __metadata("design:paramtypes", [Object])
], Product);
//# sourceMappingURL=product.model.js.map