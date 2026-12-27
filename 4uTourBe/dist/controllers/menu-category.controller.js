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
exports.MenuCategoryController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
function formatCategoryOut(cat) {
    if (!cat)
        return cat;
    const raw = typeof cat.toJSON === 'function' ? cat.toJSON() : { ...cat };
    if (typeof raw.subItems === 'string') {
        try {
            raw.subItems = JSON.parse(raw.subItems);
        }
        catch {
            raw.subItems = [];
        }
    }
    else if (!raw.subItems) {
        raw.subItems = [];
    }
    return raw;
}
function sanitizeCategoryIn(cat) {
    const payload = { ...cat };
    if (payload.subItems !== undefined && payload.subItems !== null) {
        if (typeof payload.subItems === 'object') {
            payload.subItems = JSON.stringify(payload.subItems);
        }
    }
    return payload;
}
let MenuCategoryController = class MenuCategoryController {
    constructor(menuCategoryRepository) {
        this.menuCategoryRepository = menuCategoryRepository;
    }
    async create(menuCategory) {
        const payload = sanitizeCategoryIn(menuCategory);
        const created = await this.menuCategoryRepository.create(payload);
        return formatCategoryOut(created);
    }
    async count(where) {
        return this.menuCategoryRepository.count(where);
    }
    async find(filter) {
        const list = await this.menuCategoryRepository.find(filter || { order: ['orderIndex ASC', 'id ASC'] });
        return list.map(formatCategoryOut);
    }
    async findById(id) {
        const cat = await this.menuCategoryRepository.findById(id);
        return formatCategoryOut(cat);
    }
    async updateById(id, menuCategory) {
        const payload = sanitizeCategoryIn(menuCategory);
        await this.menuCategoryRepository.updateById(id, payload);
        const updated = await this.menuCategoryRepository.findById(id);
        return formatCategoryOut(updated);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.menuCategoryRepository.deleteById(num);
        }
        else {
            const existing = await this.menuCategoryRepository.find({ where: { slug: id } });
            if (existing && existing.length > 0 && existing[0].id) {
                await this.menuCategoryRepository.deleteById(existing[0].id);
            }
        }
    }
};
exports.MenuCategoryController = MenuCategoryController;
__decorate([
    (0, rest_1.post)('/menu-categories'),
    (0, rest_1.response)(200, {
        description: 'MenuCategory model instance',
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
], MenuCategoryController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/menu-categories/count'),
    (0, rest_1.response)(200, {
        description: 'MenuCategory model count',
        content: { 'application/json': { schema: repository_1.CountSchema } },
    }),
    __param(0, rest_1.param.where(models_1.MenuCategory)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "count", null);
__decorate([
    (0, rest_1.get)('/menu-categories'),
    (0, rest_1.response)(200, {
        description: 'Array of MenuCategory model instances',
        content: {
            'application/json': {
                schema: {
                    type: 'array',
                    items: { type: 'object' },
                },
            },
        },
    }),
    __param(0, rest_1.param.filter(models_1.MenuCategory)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/menu-categories/{id}'),
    (0, rest_1.response)(200, {
        description: 'MenuCategory model instance',
        content: {
            'application/json': {
                schema: { type: 'object' },
            },
        },
    }),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/menu-categories/{id}'),
    (0, rest_1.response)(200, {
        description: 'MenuCategory PATCH success',
    }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: { type: 'object', additionalProperties: true },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/menu-categories/{id}'),
    (0, rest_1.response)(204, {
        description: 'MenuCategory DELETE success',
    }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], MenuCategoryController.prototype, "deleteById", null);
exports.MenuCategoryController = MenuCategoryController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.MenuCategoryRepository)),
    __metadata("design:paramtypes", [repositories_1.MenuCategoryRepository])
], MenuCategoryController);
//# sourceMappingURL=menu-category.controller.js.map