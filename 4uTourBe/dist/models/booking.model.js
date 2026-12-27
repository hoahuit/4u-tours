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
exports.Booking = void 0;
const repository_1 = require("@loopback/repository");
let Booking = class Booking extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.Booking = Booking;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], Booking.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'bookingCode' }, postgresql: { columnName: 'bookingCode' },
    }),
    __metadata("design:type", String)
], Booking.prototype, "bookingCode", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerName' }, postgresql: { columnName: 'customerName' },
    }),
    __metadata("design:type", String)
], Booking.prototype, "customerName", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'customerEmail' }, postgresql: { columnName: 'customerEmail' },
    }),
    __metadata("design:type", String)
], Booking.prototype, "customerEmail", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerPhone' }, postgresql: { columnName: 'customerPhone' },
    }),
    __metadata("design:type", String)
], Booking.prototype, "customerPhone", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        default: 'Sáng (8h - 12h)',
        mysql: { columnName: 'preferredCallTime' }, postgresql: { columnName: 'preferredCallTime' },
    }),
    __metadata("design:type", String)
], Booking.prototype, "preferredCallTime", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'tourName' }, postgresql: { columnName: 'tourName' },
    }),
    __metadata("design:type", String)
], Booking.prototype, "tourName", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'travelDate' }, postgresql: { columnName: 'travelDate' },
    }),
    __metadata("design:type", String)
], Booking.prototype, "travelDate", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        default: 1,
        mysql: { columnName: 'guestsCount' }, postgresql: { columnName: 'guestsCount' },
    }),
    __metadata("design:type", Number)
], Booking.prototype, "guestsCount", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: false,
    }),
    __metadata("design:type", Number)
], Booking.prototype, "amount", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        default: 'Chưa tư vấn',
    }),
    __metadata("design:type", String)
], Booking.prototype, "status", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        defaultFn: 'now',
        mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' },
    }),
    __metadata("design:type", String)
], Booking.prototype, "createdAt", void 0);
exports.Booking = Booking = __decorate([
    (0, repository_1.model)({
        settings: {
            mysql: { table: 'Bookings' }, postgresql: { table: 'Bookings' }
        }
    }),
    __metadata("design:paramtypes", [Object])
], Booking);
//# sourceMappingURL=booking.model.js.map