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
exports.DestinationController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
let DestinationController = class DestinationController {
    constructor(destinationRepository) {
        this.destinationRepository = destinationRepository;
    }
    async create(destination) {
        return this.destinationRepository.create(destination);
    }
    async find(filter) {
        return this.destinationRepository.find(filter);
    }
    async findById(id) {
        return this.destinationRepository.findById(id);
    }
    async updateById(id, destination) {
        await this.destinationRepository.updateById(id, destination);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.destinationRepository.deleteById(num);
        }
        else {
            const existing = await this.destinationRepository.find({ where: { slug: id } });
            if (existing && existing.length > 0 && existing[0].id) {
                await this.destinationRepository.deleteById(existing[0].id);
            }
        }
    }
};
exports.DestinationController = DestinationController;
__decorate([
    (0, rest_1.post)('/destinations'),
    __param(0, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DestinationController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/destinations'),
    __param(0, rest_1.param.filter(models_1.Destination)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], DestinationController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/destinations/{id}'),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], DestinationController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/destinations/{id}'),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], DestinationController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/destinations/{id}'),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], DestinationController.prototype, "deleteById", null);
exports.DestinationController = DestinationController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.DestinationRepository)),
    __metadata("design:paramtypes", [repositories_1.DestinationRepository])
], DestinationController);
//# sourceMappingURL=destination.controller.js.map