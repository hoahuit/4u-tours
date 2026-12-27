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
exports.TestimonialController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
let TestimonialController = class TestimonialController {
    constructor(testimonialRepository) {
        this.testimonialRepository = testimonialRepository;
    }
    async create(testimonial) {
        return this.testimonialRepository.create(testimonial);
    }
    async find(filter) {
        return this.testimonialRepository.find(filter);
    }
    async findById(id) {
        return this.testimonialRepository.findById(id);
    }
    async updateById(id, testimonial) {
        await this.testimonialRepository.updateById(id, testimonial);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.testimonialRepository.deleteById(num);
        }
    }
};
exports.TestimonialController = TestimonialController;
__decorate([
    (0, rest_1.post)('/testimonials'),
    __param(0, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TestimonialController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/testimonials'),
    __param(0, rest_1.param.filter(models_1.Testimonial)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], TestimonialController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/testimonials/{id}'),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], TestimonialController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/testimonials/{id}'),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], TestimonialController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/testimonials/{id}'),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TestimonialController.prototype, "deleteById", null);
exports.TestimonialController = TestimonialController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.TestimonialRepository)),
    __metadata("design:paramtypes", [repositories_1.TestimonialRepository])
], TestimonialController);
//# sourceMappingURL=testimonial.controller.js.map