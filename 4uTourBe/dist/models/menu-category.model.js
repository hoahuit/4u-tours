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
Object.defineProperty(exports, "__esModule", { value: true });
exports.MenuCategory = void 0;
const repository_1 = require("@loopback/repository");
let MenuCategory = class MenuCategory extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.MenuCategory = MenuCategory;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], MenuCategory.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
    }),
    __metadata("design:type", String)
], MenuCategory.prototype, "name", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
    }),
    __metadata("design:type", String)
], MenuCategory.prototype, "slug", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        default: null,
        mysql: { columnName: 'parentSlug' }, postgresql: { columnName: 'parentSlug' },
    }),
    __metadata("design:type", String)
], MenuCategory.prototype, "parentSlug", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        default: 'mega_menu',
        mysql: { columnName: 'menuType' }, postgresql: { columnName: 'menuType' },
    }),
    __metadata("design:type", String)
], MenuCategory.prototype, "menuType", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        default: 0,
        mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' },
    }),
    __metadata("design:type", Number)
], MenuCategory.prototype, "orderIndex", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
    }),
    __metadata("design:type", String)
], MenuCategory.prototype, "icon", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
    }),
    __metadata("design:type", String)
], MenuCategory.prototype, "color", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        mysql: { columnName: 'iconColor' }, postgresql: { columnName: 'iconColor' },
    }),
    __metadata("design:type", String)
], MenuCategory.prototype, "iconColor", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
    }),
    __metadata("design:type", String)
], MenuCategory.prototype, "description", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'any',
        mysql: { columnName: 'subItems' }, postgresql: { columnName: 'subItems' },
    }),
    __metadata("design:type", Object)
], MenuCategory.prototype, "subItems", void 0);
exports.MenuCategory = MenuCategory = __decorate([
    (0, repository_1.model)({
        settings: {
            mysql: { table: 'MenuCategories' }, postgresql: { table: 'MenuCategories' },
        },
    }),
    __metadata("design:paramtypes", [Object])
], MenuCategory);
//# sourceMappingURL=menu-category.model.js.map