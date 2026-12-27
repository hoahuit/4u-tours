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
exports.PromotionController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
let PromotionController = class PromotionController {
    constructor(promotionRepository) {
        this.promotionRepository = promotionRepository;
    }
    async create(promotion) {
        return this.promotionRepository.create(promotion);
    }
    async find(filter) {
        return this.promotionRepository.find(filter);
    }
    async findById(id) {
        return this.promotionRepository.findById(id);
    }
    async updateById(id, promotion) {
        await this.promotionRepository.updateById(id, promotion);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.promotionRepository.deleteById(num);
        }
    }
    /**
     * Validate a coupon code and return discount information.
     * Used by the booking flow to apply Giá Tri ân.
     */
    async validateCode(body) {
        const inputCode = (body.code || '').trim().toUpperCase();
        if (!inputCode) {
            return { valid: false, discountPercent: 0, title: '', code: inputCode, message: 'Vui lòng nhập mã ưu đãi' };
        }
        const matchingPromotions = await this.promotionRepository.find({
            where: { code: inputCode },
        });
        if (matchingPromotions.length === 0) {
            return { valid: false, discountPercent: 0, title: '', code: inputCode, message: 'Mã ưu đãi không tồn tại' };
        }
        const promotion = matchingPromotions[0];
        // Check expiry date (format: YYYY-MM-DD or DD/MM/YYYY)
        const isExpired = this.checkPromotionExpired(promotion.expiryDate);
        if (isExpired) {
            return { valid: false, discountPercent: 0, title: promotion.title, code: inputCode, message: 'Mã ưu đãi đã hết hạn sử dụng' };
        }
        // Parse applicable tour slugs
        let parsedApplicableSlugs = [];
        if (promotion.applicableTourSlugs && typeof promotion.applicableTourSlugs === 'string') {
            const raw = promotion.applicableTourSlugs.trim();
            if (raw && raw !== 'all' && raw !== 'ALL') {
                try {
                    if (raw.startsWith('[') && raw.endsWith(']')) {
                        parsedApplicableSlugs = JSON.parse(raw);
                    }
                    else {
                        parsedApplicableSlugs = raw.split(',').map(s => s.trim()).filter(Boolean);
                    }
                }
                catch {
                    parsedApplicableSlugs = raw.split(',').map(s => s.trim()).filter(Boolean);
                }
            }
        }
        // If restricted to specific tours, check if customer's selected tour matches
        if (parsedApplicableSlugs.length > 0) {
            const reqSlug = (body.tourSlug || '').trim().toLowerCase();
            const reqTitle = (body.tourTitle || '').trim().toLowerCase();
            if (reqSlug || reqTitle) {
                const isMatched = parsedApplicableSlugs.some(slug => {
                    const s = slug.toLowerCase();
                    return s === reqSlug || (reqTitle && reqTitle.includes(s)) || (s && reqSlug.includes(s));
                });
                if (!isMatched) {
                    return {
                        valid: false,
                        discountPercent: 0,
                        title: promotion.title,
                        code: inputCode,
                        applicableTourSlugs: parsedApplicableSlugs,
                        message: 'Mã voucher này chỉ áp dụng cho một số tour nhất định, không áp dụng cho tour này.',
                    };
                }
            }
        }
        const discountPercent = promotion.discountPercent ?? 0;
        return {
            valid: true,
            discountPercent,
            title: promotion.title,
            code: inputCode,
            message: parsedApplicableSlugs.length > 0 ? 'Mã ưu đãi hợp lệ cho tour này' : 'Áp dụng cho tất cả các Tour',
            applicableTourSlugs: parsedApplicableSlugs,
        };
    }
    checkPromotionExpired(expiryDate) {
        if (!expiryDate)
            return false;
        const trimmed = expiryDate.trim();
        const now = new Date();
        // Try ISO format (YYYY-MM-DD)
        const isoDate = new Date(trimmed);
        if (!isNaN(isoDate.getTime())) {
            return isoDate < now;
        }
        // Try DD/MM/YYYY format
        const dmyMatch = trimmed.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
        if (dmyMatch) {
            const expiry = new Date(parseInt(dmyMatch[3], 10), parseInt(dmyMatch[2], 10) - 1, parseInt(dmyMatch[1], 10), 23, 59, 59);
            return expiry < now;
        }
        return false;
    }
};
exports.PromotionController = PromotionController;
__decorate([
    (0, rest_1.post)('/promotions'),
    __param(0, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PromotionController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/promotions'),
    __param(0, rest_1.param.filter(models_1.Promotion)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PromotionController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/promotions/{id}'),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], PromotionController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/promotions/{id}'),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], PromotionController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/promotions/{id}'),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], PromotionController.prototype, "deleteById", null);
__decorate([
    (0, rest_1.post)('/promotions/validate-code'),
    (0, rest_1.response)(200, {
        description: 'Coupon validation result',
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    properties: {
                        valid: { type: 'boolean' },
                        discountPercent: { type: 'number' },
                        title: { type: 'string' },
                        code: { type: 'string' },
                        message: { type: 'string' },
                        applicableTourSlugs: { type: 'array', items: { type: 'string' } },
                    },
                },
            },
        },
    }),
    __param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    required: ['code'],
                    properties: {
                        code: { type: 'string' },
                        tourSlug: { type: 'string' },
                        tourTitle: { type: 'string' },
                    },
                },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], PromotionController.prototype, "validateCode", null);
exports.PromotionController = PromotionController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.PromotionRepository)),
    __metadata("design:paramtypes", [repositories_1.PromotionRepository])
], PromotionController);
//# sourceMappingURL=promotion.controller.js.map