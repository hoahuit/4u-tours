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
exports.TourFaq = void 0;
const repository_1 = require("@loopback/repository");
let TourFaq = class TourFaq extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.TourFaq = TourFaq;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], TourFaq.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', required: true, mysql: { columnName: 'tourId' }, postgresql: { columnName: 'tourId' } }),
    __metadata("design:type", Number)
], TourFaq.prototype, "tourId", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", String)
], TourFaq.prototype, "question", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { dataType: 'text' }, postgresql: { dataType: 'text' } }),
    __metadata("design:type", String)
], TourFaq.prototype, "answer", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } }),
    __metadata("design:type", Number)
], TourFaq.prototype, "orderIndex", void 0);
exports.TourFaq = TourFaq = __decorate([
    (0, repository_1.model)({
        settings: {
            strict: false,
            mysql: { table: 'TourFaqs' }, postgresql: { table: 'TourFaqs' },
        },
    }),
    __metadata("design:paramtypes", [Object])
], TourFaq);
//# sourceMappingURL=tour-faq.model.js.map