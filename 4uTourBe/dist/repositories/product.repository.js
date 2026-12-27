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
exports.ProductRepository = void 0;
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const datasources_1 = require("../datasources");
const models_1 = require("../models");
let ProductRepository = class ProductRepository extends repository_1.DefaultCrudRepository {
    constructor(dataSource, productImageRepoGetter, productSpecRepoGetter) {
        super(models_1.Product, dataSource);
        this.productImageRepoGetter = productImageRepoGetter;
        this.productSpecRepoGetter = productSpecRepoGetter;
        this.productImages = this.createHasManyRepositoryFactoryFor('productImages', productImageRepoGetter);
        this.registerInclusionResolver('productImages', this.productImages.inclusionResolver);
        this.productSpecifications = this.createHasManyRepositoryFactoryFor('productSpecifications', productSpecRepoGetter);
        this.registerInclusionResolver('productSpecifications', this.productSpecifications.inclusionResolver);
    }
};
exports.ProductRepository = ProductRepository;
exports.ProductRepository = ProductRepository = __decorate([
    __param(0, (0, core_1.inject)('datasources.db')),
    __param(1, repository_1.repository.getter('ProductImageRepository')),
    __param(2, repository_1.repository.getter('ProductSpecificationRepository')),
    __metadata("design:paramtypes", [datasources_1.DbDataSource, Function, Function])
], ProductRepository);
//# sourceMappingURL=product.repository.js.map