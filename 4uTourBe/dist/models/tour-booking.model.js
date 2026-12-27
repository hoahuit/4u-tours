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
exports.TourBooking = void 0;
const repository_1 = require("@loopback/repository");
let TourBooking = class TourBooking extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.TourBooking = TourBooking;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], TourBooking.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'bookingCode' }, postgresql: { columnName: 'bookingCode' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "bookingCode", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerName' }, postgresql: { columnName: 'customerName' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "customerName", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerPhone' }, postgresql: { columnName: 'customerPhone' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "customerPhone", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'customerEmail' }, postgresql: { columnName: 'customerEmail' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "customerEmail", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'shippingAddress' }, postgresql: { columnName: 'shippingAddress' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "shippingAddress", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'tourTitle' }, postgresql: { columnName: 'tourTitle' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "tourTitle", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'tourSlug' }, postgresql: { columnName: 'tourSlug' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "tourSlug", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        default: 0,
        mysql: { columnName: 'tourPrice' }, postgresql: { columnName: 'tourPrice' },
    }),
    __metadata("design:type", Number)
], TourBooking.prototype, "tourPrice", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'departureDate' }, postgresql: { columnName: 'departureDate' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "departureDate", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        default: 1,
        mysql: { columnName: 'numberOfGuests' }, postgresql: { columnName: 'numberOfGuests' },
    }),
    __metadata("design:type", Number)
], TourBooking.prototype, "numberOfGuests", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'addonItemsJson' }, postgresql: { columnName: 'addonItemsJson' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "addonItemsJson", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        default: 0,
        mysql: { columnName: 'totalAmount' }, postgresql: { columnName: 'totalAmount' },
    }),
    __metadata("design:type", Number)
], TourBooking.prototype, "totalAmount", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        default: 'Chuyển khoản QR',
        mysql: { columnName: 'paymentMethod' }, postgresql: { columnName: 'paymentMethod' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "paymentMethod", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "notes", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        default: 'Chờ xác nhận',
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "status", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' },
    }),
    __metadata("design:type", String)
], TourBooking.prototype, "createdAt", void 0);
exports.TourBooking = TourBooking = __decorate([
    (0, repository_1.model)({
        settings: {
            mysql: { table: 'TourBookings' }, postgresql: { table: 'TourBookings' },
            strict: false,
        },
    }),
    __metadata("design:paramtypes", [Object])
], TourBooking);
//# sourceMappingURL=tour-booking.model.js.map