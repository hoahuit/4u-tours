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
exports.TourReview = void 0;
const repository_1 = require("@loopback/repository");
let TourReview = class TourReview extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.TourReview = TourReview;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], TourReview.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', required: true, mysql: { columnName: 'tourId' }, postgresql: { columnName: 'tourId' } }),
    __metadata("design:type", Number)
], TourReview.prototype, "tourId", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { columnName: 'authorName' }, postgresql: { columnName: 'authorName' } }),
    __metadata("design:type", String)
], TourReview.prototype, "authorName", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 5 }),
    __metadata("design:type", Number)
], TourReview.prototype, "rating", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", String)
], TourReview.prototype, "comment", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], TourReview.prototype, "avatar", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' } }),
    __metadata("design:type", String)
], TourReview.prototype, "createdAt", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } }),
    __metadata("design:type", Number)
], TourReview.prototype, "orderIndex", void 0);
exports.TourReview = TourReview = __decorate([
    (0, repository_1.model)({
        settings: {
            strict: false,
            mysql: { table: 'TourReviews' }, postgresql: { table: 'TourReviews' },
        },
    }),
    __metadata("design:paramtypes", [Object])
], TourReview);
//# sourceMappingURL=tour-review.model.js.map