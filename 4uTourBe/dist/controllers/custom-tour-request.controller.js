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
exports.CustomTourRequestController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
const services_1 = require("../services");
let CustomTourRequestController = class CustomTourRequestController {
    constructor(customTourRequestRepo) {
        this.customTourRequestRepo = customTourRequestRepo;
    }
    async create(data) {
        const payload = { ...data };
        if (payload.id)
            delete payload.id;
        payload.requestCode = payload.requestCode || `CTR-${Date.now().toString().slice(-6)}`;
        payload.customerName = (payload.customerName || payload.name || 'Khách hàng may đo').toString().trim();
        payload.customerPhone = (payload.customerPhone || payload.phone || 'Chưa cung cấp').toString().trim();
        payload.preferredCallTime = payload.preferredCallTime || 'Sáng (8h - 12h)';
        payload.status = payload.status || 'Chưa tư vấn';
        payload.durationDays = Number(payload.durationDays) || 3;
        // Intelligent guest count parsing
        let parsedGuests = Number(payload.numberOfGuests);
        const guestLabel = payload.guestCount ? String(payload.guestCount).trim() : '';
        if (isNaN(parsedGuests) || parsedGuests <= 0) {
            const guestStr = guestLabel || String(payload.numberOfGuests || '');
            if (guestStr.includes('1 người') || guestStr.includes('Cá nhân') || guestStr.includes('Solo'))
                parsedGuests = 1;
            else if (guestStr.includes('2 người') || guestStr.includes('Cặp đôi'))
                parsedGuests = 2;
            else if (guestStr.includes('3') || guestStr.includes('Gia đình'))
                parsedGuests = 4;
            else if (guestStr.includes('6') || guestStr.includes('Nhóm bạn'))
                parsedGuests = 8;
            else if (guestStr.includes('10') || guestStr.includes('Doanh nghiệp') || guestStr.includes('Đoàn thể'))
                parsedGuests = 15;
            else
                parsedGuests = 2;
        }
        payload.numberOfGuests = parsedGuests;
        // Preserve group scale label in specialRequests if provided
        if (guestLabel) {
            const existingReq = payload.specialRequests ? String(payload.specialRequests).trim() : '';
            if (!existingReq.includes('[Quy mô đoàn:')) {
                payload.specialRequests = existingReq
                    ? `[Quy mô đoàn: ${guestLabel}]\n${existingReq}`
                    : `[Quy mô đoàn: ${guestLabel}]`;
            }
            delete payload.guestCount;
        }
        payload.budgetPerPerson = payload.budgetPerPerson ? Number(payload.budgetPerPerson) : undefined;
        const createdRequest = await this.customTourRequestRepo.create(payload);
        const targetCustomerEmail = (createdRequest.customerEmail || payload.customerEmail || payload.email || '').toString().trim();
        console.log(`[CustomTourRequestController] Dispatching custom tour email to customer: "${targetCustomerEmail}"`);
        // Gửi email xác nhận tiếp nhận cho khách & báo lead cho Admin
        services_1.emailService.sendCustomTourNotification({
            requestCode: createdRequest.requestCode || payload.requestCode,
            customerName: createdRequest.customerName || payload.customerName,
            customerPhone: createdRequest.customerPhone || payload.customerPhone,
            customerEmail: targetCustomerEmail,
            destination: createdRequest.destination || payload.destination,
            durationDays: createdRequest.durationDays || payload.durationDays,
            numberOfGuests: createdRequest.numberOfGuests || payload.numberOfGuests,
            budgetPerPerson: createdRequest.budgetPerPerson || payload.budgetPerPerson,
            travelStyle: createdRequest.travelStyle || payload.travelStyle,
            departureMonth: createdRequest.departureMonth || payload.departureMonth,
            preferredCallTime: createdRequest.preferredCallTime || payload.preferredCallTime,
            specialRequests: createdRequest.specialRequests || payload.specialRequests,
        }).catch(err => {
            console.error('[CustomTourRequestController] Email dispatch error:', err?.message || err);
        });
        return createdRequest;
    }
    async find(filter) {
        return this.customTourRequestRepo.find(filter);
    }
    async findById(id) {
        return this.customTourRequestRepo.findById(id);
    }
    async updateById(id, data) {
        await this.customTourRequestRepo.updateById(id, data);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.customTourRequestRepo.deleteById(num);
        }
    }
};
exports.CustomTourRequestController = CustomTourRequestController;
__decorate([
    (0, rest_1.post)('/custom-tour-requests'),
    (0, rest_1.response)(200, {
        description: 'CustomTourRequest instance created',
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
], CustomTourRequestController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/custom-tour-requests'),
    (0, rest_1.response)(200, {
        description: 'Array of CustomTourRequests',
        content: {
            'application/json': {
                schema: { type: 'array', items: (0, rest_1.getModelSchemaRef)(models_1.CustomTourRequest) },
            },
        },
    }),
    __param(0, rest_1.param.filter(models_1.CustomTourRequest)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], CustomTourRequestController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/custom-tour-requests/{id}'),
    (0, rest_1.response)(200, {
        description: 'CustomTourRequest instance',
        content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.CustomTourRequest) } },
    }),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], CustomTourRequestController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/custom-tour-requests/{id}'),
    (0, rest_1.response)(204, { description: 'CustomTourRequest PATCH success' }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], CustomTourRequestController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/custom-tour-requests/{id}'),
    (0, rest_1.response)(204, { description: 'CustomTourRequest DELETE success' }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], CustomTourRequestController.prototype, "deleteById", null);
exports.CustomTourRequestController = CustomTourRequestController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.CustomTourRequestRepository)),
    __metadata("design:paramtypes", [repositories_1.CustomTourRequestRepository])
], CustomTourRequestController);
//# sourceMappingURL=custom-tour-request.controller.js.map