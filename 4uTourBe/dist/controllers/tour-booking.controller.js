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
exports.TourBookingController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
const services_1 = require("../services");
let TourBookingController = class TourBookingController {
    constructor(tourBookingRepository) {
        this.tourBookingRepository = tourBookingRepository;
    }
    async create(tourBooking) {
        const payload = { ...tourBooking };
        if (payload.id)
            delete payload.id;
        if (!payload.bookingCode) {
            payload.bookingCode = `BK-${Date.now().toString().slice(-6)}`;
        }
        payload.customerName = (payload.customerName || 'Khách hàng 4U').toString().trim();
        payload.customerPhone = (payload.customerPhone || 'Chưa cung cấp').toString().trim();
        payload.tourTitle = (payload.tourTitle || 'Retreat Tour').toString().trim();
        payload.status = payload.status || 'Chờ xác nhận';
        if (!payload.createdAt) {
            payload.createdAt = new Date().toISOString();
        }
        if (Array.isArray(payload.addonItems)) {
            payload.addonItemsJson = JSON.stringify(payload.addonItems);
            delete payload.addonItems;
        }
        const createdBooking = await this.tourBookingRepository.create(payload);
        const targetCustomerEmail = (createdBooking.customerEmail || payload.customerEmail || payload.email || '').toString().trim();
        console.log(`[TourBookingController] Dispatching booking email to customer: "${targetCustomerEmail}"`);
        // Gửi email xác nhận cho khách và cảnh báo lead mới cho Admin (Bất đồng bộ)
        services_1.emailService.sendTourBookingNotification({
            bookingCode: createdBooking.bookingCode || payload.bookingCode,
            customerName: createdBooking.customerName || payload.customerName,
            customerPhone: createdBooking.customerPhone || payload.customerPhone,
            customerEmail: targetCustomerEmail,
            tourTitle: createdBooking.tourTitle || payload.tourTitle,
            departureDate: createdBooking.departureDate || payload.departureDate,
            numberOfGuests: createdBooking.numberOfGuests || payload.numberOfGuests,
            totalAmount: createdBooking.totalAmount || payload.totalAmount,
            paymentMethod: createdBooking.paymentMethod || payload.paymentMethod,
            status: createdBooking.status || payload.status,
            notes: createdBooking.notes || payload.notes,
        }).catch(err => {
            console.error('[TourBookingController] Email dispatch error:', err?.message || err);
        });
        return createdBooking;
    }
    async find(filter) {
        return this.tourBookingRepository.find(filter);
    }
    async findById(id) {
        return this.tourBookingRepository.findById(id);
    }
    async updateById(id, tourBooking) {
        const payload = { ...tourBooking };
        if (Array.isArray(payload.addonItems)) {
            payload.addonItemsJson = JSON.stringify(payload.addonItems);
            delete payload.addonItems;
        }
        await this.tourBookingRepository.updateById(id, payload);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.tourBookingRepository.deleteById(num);
        }
    }
};
exports.TourBookingController = TourBookingController;
__decorate([
    (0, rest_1.post)('/tour-bookings'),
    (0, rest_1.response)(200, {
        description: 'TourBooking instance created',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: { type: 'object', additionalProperties: true },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TourBookingController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/tour-bookings'),
    (0, rest_1.response)(200, {
        description: 'Array of TourBookings',
        content: {
            'application/json': {
                schema: { type: 'array', items: (0, rest_1.getModelSchemaRef)(models_1.TourBooking) },
            },
        },
    }),
    __param(0, rest_1.param.filter(models_1.TourBooking)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TourBookingController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/tour-bookings/{id}'),
    (0, rest_1.response)(200, {
        description: 'TourBooking instance',
        content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.TourBooking) } },
    }),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TourBookingController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/tour-bookings/{id}'),
    (0, rest_1.response)(204, { description: 'TourBooking PATCH success' }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], TourBookingController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/tour-bookings/{id}'),
    (0, rest_1.response)(204, { description: 'TourBooking DELETE success' }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TourBookingController.prototype, "deleteById", null);
exports.TourBookingController = TourBookingController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.TourBookingRepository)),
    __metadata("design:paramtypes", [repositories_1.TourBookingRepository])
], TourBookingController);
//# sourceMappingURL=tour-booking.controller.js.map