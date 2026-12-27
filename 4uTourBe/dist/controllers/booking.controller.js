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
exports.BookingController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
const services_1 = require("../services");
let BookingController = class BookingController {
    constructor(bookingRepository) {
        this.bookingRepository = bookingRepository;
    }
    async create(booking) {
        const payload = { ...booking };
        if (!payload.bookingCode) {
            payload.bookingCode = `BK-${Date.now().toString().slice(-6)}`;
        }
        const created = await this.bookingRepository.create(payload);
        const targetCustomerEmail = (created.customerEmail || payload.customerEmail || payload.email || '').toString().trim();
        console.log(`[BookingController] Dispatching booking email to customer: "${targetCustomerEmail}"`);
        services_1.emailService.sendTourBookingNotification({
            bookingCode: created.bookingCode || payload.bookingCode,
            customerName: created.customerName || payload.customerName,
            customerPhone: created.customerPhone || payload.customerPhone,
            customerEmail: targetCustomerEmail,
            tourTitle: created.tourName || payload.tourName || 'Retreat Tour',
            departureDate: created.travelDate || payload.travelDate,
            numberOfGuests: created.guestsCount || payload.guestsCount,
            totalAmount: created.amount || payload.amount,
            status: created.status || payload.status,
        }).catch(err => {
            console.error('[BookingController] Email dispatch error:', err?.message || err);
        });
        return created;
    }
    async find(filter) {
        return this.bookingRepository.find(filter);
    }
    async findById(id) {
        return this.bookingRepository.findById(id);
    }
    async updateById(id, booking) {
        await this.bookingRepository.updateById(id, booking);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.bookingRepository.deleteById(num);
        }
    }
};
exports.BookingController = BookingController;
__decorate([
    (0, rest_1.post)('/bookings'),
    (0, rest_1.response)(200, { description: 'Booking instance created', content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.Booking) } } }),
    __param(0, (0, rest_1.requestBody)({ content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.Booking, { exclude: ['id'] }) } } })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BookingController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/bookings'),
    (0, rest_1.response)(200, { description: 'Array of Bookings', content: { 'application/json': { schema: { type: 'array', items: (0, rest_1.getModelSchemaRef)(models_1.Booking) } } } }),
    __param(0, rest_1.param.filter(models_1.Booking)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BookingController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/bookings/{id}'),
    (0, rest_1.response)(200, { description: 'Booking instance', content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.Booking) } } }),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BookingController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/bookings/{id}'),
    (0, rest_1.response)(204, { description: 'Booking PATCH success' }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], BookingController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/bookings/{id}'),
    (0, rest_1.response)(204, { description: 'Booking DELETE success' }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BookingController.prototype, "deleteById", null);
exports.BookingController = BookingController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.BookingRepository)),
    __metadata("design:paramtypes", [repositories_1.BookingRepository])
], BookingController);
//# sourceMappingURL=booking.controller.js.map