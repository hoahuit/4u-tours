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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProductController = void 0;
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const fs_1 = __importDefault(require("fs"));
const models_1 = require("../models");
const repositories_1 = require("../repositories");
const services_1 = require("../services");
const DEFAULT_PRODUCT_INCLUDE = [
    { relation: 'productImages', scope: { order: ['orderIndex ASC'] } },
    { relation: 'productSpecifications', scope: { order: ['orderIndex ASC'] } },
];
function safeJsonParse(val) {
    if (val === null || val === undefined)
        return val;
    if (typeof val !== 'string')
        return val;
    const trimmed = val.trim();
    if (!trimmed.startsWith('[') && !trimmed.startsWith('{'))
        return val;
    try {
        return JSON.parse(trimmed);
    }
    catch {
        return val;
    }
}
function enrichProductResponse(product) {
    if (!product)
        return product;
    const jsonFields = ['gallery', 'specifications'];
    for (const field of jsonFields) {
        if (product[field] && typeof product[field] === 'string') {
            product[field] = safeJsonParse(product[field]);
        }
    }
    return product;
}
let ProductController = class ProductController {
    constructor(productRepository, productImageRepo, productSpecRepo) {
        this.productRepository = productRepository;
        this.productImageRepo = productImageRepo;
        this.productSpecRepo = productSpecRepo;
    }
    async upsertProductChildren(productId, dto) {
        if (Array.isArray(dto.productImages)) {
            await this.productImageRepo.deleteAll({ productId });
            for (let i = 0; i < dto.productImages.length; i++) {
                const item = dto.productImages[i];
                const imageUrl = typeof item === 'string' ? item : (item.imageUrl || item.url || '');
                if (!imageUrl)
                    continue;
                await this.productImageRepo.create({
                    productId,
                    imageUrl,
                    caption: typeof item === 'object' ? (item.caption || '') : '',
                    orderIndex: typeof item === 'object' ? (item.orderIndex ?? i) : i,
                });
            }
        }
        if (Array.isArray(dto.productSpecifications)) {
            await this.productSpecRepo.deleteAll({ productId });
            for (let i = 0; i < dto.productSpecifications.length; i++) {
                const item = dto.productSpecifications[i];
                if (!item.specKey)
                    continue;
                await this.productSpecRepo.create({
                    productId,
                    specKey: item.specKey || item.key || '',
                    specValue: item.specValue || item.value || '',
                    orderIndex: item.orderIndex ?? i,
                });
            }
        }
    }
    async downloadTemplate(res) {
        const filePath = (0, services_1.resolveFilePath)(undefined, 'kollection4u-update.xlsx');
        res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
        res.setHeader('Content-Disposition', 'attachment; filename="kollection4u-update.xlsx"');
        const fileStream = fs_1.default.createReadStream(filePath);
        return fileStream.pipe(res);
    }
    async importExcel(body) {
        return (0, services_1.importProductsFromExcel)(body?.filePath, body?.fileData);
    }
    async create(product) {
        const { productImages, productSpecifications, ...productData } = product;
        const created = await this.productRepository.create(productData);
        if (created.id) {
            await this.upsertProductChildren(created.id, product);
        }
        const result = await this.productRepository.findById(created.id, { include: DEFAULT_PRODUCT_INCLUDE });
        return enrichProductResponse(result);
    }
    async count(where) {
        return this.productRepository.count(where);
    }
    async find(filter) {
        const effectiveFilter = {
            ...filter,
            include: filter?.include ?? DEFAULT_PRODUCT_INCLUDE,
            order: filter?.order ?? ['id DESC'],
        };
        const products = await this.productRepository.find(effectiveFilter);
        return products.map(enrichProductResponse);
    }
    async findById(id, filter) {
        const effectiveFilter = {
            ...filter,
            include: filter?.include ?? DEFAULT_PRODUCT_INCLUDE,
        };
        const product = await this.productRepository.findById(id, effectiveFilter);
        return enrichProductResponse(product);
    }
    async findBySlug(slug) {
        const products = await this.productRepository.find({
            where: { slug },
            include: DEFAULT_PRODUCT_INCLUDE,
        });
        if (products.length > 0)
            return enrichProductResponse(products[0]);
        return null;
    }
    async updateById(id, product) {
        const { productImages, productSpecifications, ...productData } = product;
        if (productData.id)
            delete productData.id;
        await this.productRepository.updateById(id, productData);
        await this.upsertProductChildren(id, product);
        const result = await this.productRepository.findById(id, { include: DEFAULT_PRODUCT_INCLUDE });
        return enrichProductResponse(result);
    }
    async deleteById(id) {
        const num = Number(id);
        if (!isNaN(num) && num > 0) {
            await this.productImageRepo.deleteAll({ productId: num });
            await this.productSpecRepo.deleteAll({ productId: num });
            await this.productRepository.deleteById(num);
        }
        else {
            const existing = await this.productRepository.find({ where: { slug: id } });
            if (existing && existing.length > 0 && existing[0].id) {
                const productId = existing[0].id;
                await this.productImageRepo.deleteAll({ productId });
                await this.productSpecRepo.deleteAll({ productId });
                await this.productRepository.deleteById(productId);
            }
        }
    }
};
exports.ProductController = ProductController;
__decorate([
    (0, rest_1.get)('/products/download-template'),
    (0, rest_1.response)(200, {
        description: 'Download kollection4u-update.xlsx template',
    }),
    __param(0, (0, core_1.inject)(rest_1.RestBindings.Http.RESPONSE)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "downloadTemplate", null);
__decorate([
    (0, rest_1.post)('/products/import-excel'),
    (0, rest_1.response)(200, {
        description: 'Import or update products from kollection4u-update.xlsx or base64 payload',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    properties: {
                        filePath: { type: 'string' },
                        fileData: { type: 'string' },
                        filename: { type: 'string' },
                    },
                },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "importExcel", null);
__decorate([
    (0, rest_1.post)('/products'),
    (0, rest_1.response)(200, {
        description: 'Product model instance',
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
], ProductController.prototype, "create", null);
__decorate([
    (0, rest_1.get)('/products/count'),
    (0, rest_1.response)(200, {
        description: 'Product model count',
        content: { 'application/json': { schema: repository_1.CountSchema } },
    }),
    __param(0, rest_1.param.where(models_1.Product)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "count", null);
__decorate([
    (0, rest_1.get)('/products'),
    (0, rest_1.response)(200, {
        description: 'Array of Product model instances with relations',
        content: {
            'application/json': {
                schema: {
                    type: 'array',
                    items: { type: 'object' },
                },
            },
        },
    }),
    __param(0, rest_1.param.filter(models_1.Product)),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "find", null);
__decorate([
    (0, rest_1.get)('/products/{id}'),
    (0, rest_1.response)(200, {
        description: 'Product model instance',
        content: {
            'application/json': {
                schema: { type: 'object' },
            },
        },
    }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, rest_1.param.filter(models_1.Product, { exclude: 'where' })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findById", null);
__decorate([
    (0, rest_1.get)('/products/slug/{slug}'),
    (0, rest_1.response)(200, {
        description: 'Product model instance by slug',
        content: {
            'application/json': {
                schema: { type: 'object' },
            },
        },
    }),
    __param(0, rest_1.param.path.string('slug')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "findBySlug", null);
__decorate([
    (0, rest_1.patch)('/products/{id}'),
    (0, rest_1.response)(200, {
        description: 'Product PATCH success',
        content: { 'application/json': { schema: { type: 'object' } } },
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
], ProductController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/products/{id}'),
    (0, rest_1.response)(204, {
        description: 'Product DELETE success',
    }),
    __param(0, rest_1.param.path.string('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], ProductController.prototype, "deleteById", null);
exports.ProductController = ProductController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.ProductRepository)),
    __param(1, (0, repository_1.repository)(repositories_1.ProductImageRepository)),
    __param(2, (0, repository_1.repository)(repositories_1.ProductSpecificationRepository)),
    __metadata("design:paramtypes", [repositories_1.ProductRepository,
        repositories_1.ProductImageRepository,
        repositories_1.ProductSpecificationRepository])
], ProductController);
//# sourceMappingURL=product.controller.js.map