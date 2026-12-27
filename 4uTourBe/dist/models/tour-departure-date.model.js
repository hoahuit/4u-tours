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
exports.TourDepartureDate = void 0;
const repository_1 = require("@loopback/repository");
let TourDepartureDate = class TourDepartureDate extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.TourDepartureDate = TourDepartureDate;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], TourDepartureDate.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', required: true, mysql: { columnName: 'tourId' }, postgresql: { columnName: 'tourId' } }),
    __metadata("design:type", Number)
], TourDepartureDate.prototype, "tourId", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { columnName: 'departureDate' }, postgresql: { columnName: 'departureDate' } }),
    __metadata("design:type", String)
], TourDepartureDate.prototype, "departureDate", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'availableSeats' }, postgresql: { columnName: 'availableSeats' } }),
    __metadata("design:type", Number)
], TourDepartureDate.prototype, "availableSeats", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', default: 'available' }),
    __metadata("design:type", String)
], TourDepartureDate.prototype, "status", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', mysql: { columnName: 'priceOverride' }, postgresql: { columnName: 'priceOverride' } }),
    __metadata("design:type", Number)
], TourDepartureDate.prototype, "priceOverride", void 0);
__decorate([
    (0, repository_1.property)({ type: 'number', default: 0, mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' } }),
    __metadata("design:type", Number)
], TourDepartureDate.prototype, "orderIndex", void 0);
exports.TourDepartureDate = TourDepartureDate = __decorate([
    (0, repository_1.model)({
        settings: {
            strict: false,
            mysql: { table: 'TourDepartureDates' }, postgresql: { table: 'TourDepartureDates' },
        },
    }),
    __metadata("design:paramtypes", [Object])
], TourDepartureDate);
//# sourceMappingURL=tour-departure-date.model.js.map