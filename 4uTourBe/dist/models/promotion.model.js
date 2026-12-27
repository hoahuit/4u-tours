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
exports.Promotion = void 0;
const repository_1 = require("@loopback/repository");
let Promotion = class Promotion extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.Promotion = Promotion;
__decorate([
    (0, repository_1.property)({ type: 'number', id: true, generated: true }),
    __metadata("design:type", Number)
], Promotion.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Promotion.prototype, "code", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Promotion.prototype, "title", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], Promotion.prototype, "subtitle", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { columnName: 'discountBadge' }, postgresql: { columnName: 'discountBadge' } }),
    __metadata("design:type", String)
], Promotion.prototype, "discountBadge", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'discountPercent' }, postgresql: { columnName: 'discountPercent' } }),
    __metadata("design:type", Number)
], Promotion.prototype, "discountPercent", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Promotion.prototype, "category", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { columnName: 'expiryDate' }, postgresql: { columnName: 'expiryDate' } }),
    __metadata("design:type", String)
], Promotion.prototype, "expiryDate", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'applicableTourSlugs' },
        postgresql: { columnName: 'applicableTourSlugs' },
    }),
    __metadata("design:type", String)
], Promotion.prototype, "applicableTourSlugs", void 0);
exports.Promotion = Promotion = __decorate([
    (0, repository_1.model)({ settings: { mysql: { table: 'Promotions' }, postgresql: { table: 'Promotions' } } }),
    __metadata("design:paramtypes", [Object])
], Promotion);
//# sourceMappingURL=promotion.model.js.map