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
exports.BlogController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const models_1 = require("../models");
const repositories_1 = require("../repositories");
let BlogController = class BlogController {
    constructor(blogRepository) {
        this.blogRepository = blogRepository;
    }
    async create(blog) {
        return this.blogRepository.create(blog);
    }
    async find(filter) {
        return this.blogRepository.find(filter);
    }
    async findById(id) {
        return this.blogRepository.findById(id);
    }
    async updateById(id, blog) {
        await this.blogRepository.updateById(id, blog);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.blogRepository.deleteById(num);
        }
        else {
            const existing = await this.blogRepository.find({ where: { slug: id } });
            if (existing && existing.length > 0 && existing[0].id) {
                await this.blogRepository.deleteById(existing[0].id);
            }
        }
    }
};
exports.BlogController = BlogController;
__decorate([
    (0, rest_1.post)('/blogs'),
    (0, rest_1.response)(200, { description: 'Blog created', content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.Blog) } } }),
    __param(0, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/blogs'),
    (0, rest_1.response)(200, { description: 'Array of Blogs', content: { 'application/json': { schema: { type: 'array', items: (0, rest_1.getModelSchemaRef)(models_1.Blog) } } } }),
    __param(0, rest_1.param.filter(models_1.Blog)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/blogs/{id}'),
    (0, rest_1.response)(200, { description: 'Blog instance', content: { 'application/json': { schema: (0, rest_1.getModelSchemaRef)(models_1.Blog) } } }),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "findById", null);
__decorate([
    (0, rest_1.patch)('/blogs/{id}'),
    (0, rest_1.response)(204, { description: 'Blog PATCH success' }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/blogs/{id}'),
    (0, rest_1.response)(204, { description: 'Blog DELETE success' }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], BlogController.prototype, "deleteById", null);
exports.BlogController = BlogController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.BlogRepository)),
    __metadata("design:paramtypes", [repositories_1.BlogRepository])
], BlogController);
//# sourceMappingURL=blog.controller.js.map