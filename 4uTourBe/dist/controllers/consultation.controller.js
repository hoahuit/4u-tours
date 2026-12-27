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
exports.ConsultationController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
const services_1 = require("../services");
let ConsultationController = class ConsultationController {
    constructor(consultationRepository) {
        this.consultationRepository = consultationRepository;
    }
    async create(consultation) {
        const payload = { ...consultation };
        if (payload.id)
            delete payload.id;
        payload.customerName = (payload.customerName || payload.name || 'Khách hàng 4U').toString().trim();
        payload.customerPhone = (payload.customerPhone || payload.phone || 'Chưa cung cấp').toString().trim();
        payload.preferredCallTime = payload.preferredCallTime || 'Bất kỳ lúc nào';
        payload.status = payload.status || 'Chưa tư vấn';
        const createdConsultation = await this.consultationRepository.create(payload);
        const targetCustomerEmail = (createdConsultation.customerEmail || payload.customerEmail || payload.email || '').toString().trim();
        console.log(`[ConsultationController] Dispatching consultation email to customer: "${targetCustomerEmail}"`);
        // Gửi email xác nhận đăng ký tư vấn cho khách & báo lead cho Admin
        services_1.emailService.sendConsultationNotification({
            customerName: createdConsultation.customerName || payload.customerName,
            customerPhone: createdConsultation.customerPhone || payload.customerPhone,
            customerEmail: targetCustomerEmail,
            preferredCallTime: createdConsultation.preferredCallTime || payload.preferredCallTime,
            tourName: createdConsultation.tourName || payload.tourName,
            note: createdConsultation.note || payload.note,
        }).catch(err => {
            console.error('[ConsultationController] Email dispatch error:', err?.message || err);
        });
        return createdConsultation;
    }
    async find(filter) {
        return this.consultationRepository.find(filter);
    }
    async findById(id) {
        return this.consultationRepository.findById(id);
    }
    async updateById(id, consultation) {
        await this.consultationRepository.updateById(id, consultation);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.consultationRepository.deleteById(num);
        }
    }
};
exports.ConsultationController = ConsultationController;
__decorate([
    (0, rest_1.post)('/consultations'),
    (0, rest_1.response)(200, {
        description: 'Consultation instance created',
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
], ConsultationController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/consultations'),
    (0, rest_1.response)(200, {
        description: 'Array of Consultations',
        content: {
            'application/json': {
                schema: { type: 'array', items: (0, rest_1.getModelSchemaRef)(models_1.Consultation) },
            },
        },
    }),
    __param(0, rest_1.param.filter(models_1.Consultation)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ConsultationController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/consultations/{id}'),
    (0, rest_1.response)(200, {
        description: 'Consultation instance',
        content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.Consultation) } },
    }),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], ConsultationController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/consultations/{id}'),
    (0, rest_1.response)(204, { description: 'Consultation PATCH success' }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], ConsultationController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/consultations/{id}'),
    (0, rest_1.response)(204, { description: 'Consultation DELETE success' }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ConsultationController.prototype, "deleteById", null);
exports.ConsultationController = ConsultationController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.ConsultationRepository)),
    __metadata("design:paramtypes", [repositories_1.ConsultationRepository])
], ConsultationController);
//# sourceMappingURL=consultation.controller.js.map