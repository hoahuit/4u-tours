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
exports.LandingSectionTemplate = void 0;
const repository_1 = require("@loopback/repository");
let LandingSectionTemplate = class LandingSectionTemplate extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.LandingSectionTemplate = LandingSectionTemplate;
__decorate([
    (0, repository_1.property)({ type: 'string', id: true, required: true }),
    __metadata("design:type", String)
], LandingSectionTemplate.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], LandingSectionTemplate.prototype, "name", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], LandingSectionTemplate.prototype, "description", void 0);
__decorate([
    (0, repository_1.property)({ type: 'boolean', default: false, mysql: { columnName: 'isDefault' }, postgresql: { columnName: 'isDefault' } }),
    __metadata("design:type", Boolean)
], LandingSectionTemplate.prototype, "isDefault", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', default: 'active' }),
    __metadata("design:type", String)
], LandingSectionTemplate.prototype, "status", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], LandingSectionTemplate.prototype, "data", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' } }),
    __metadata("design:type", String)
], LandingSectionTemplate.prototype, "createdAt", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'updatedAt' }, postgresql: { columnName: 'updatedAt' } }),
    __metadata("design:type", String)
], LandingSectionTemplate.prototype, "updatedAt", void 0);
exports.LandingSectionTemplate = LandingSectionTemplate = __decorate([
    (0, repository_1.model)({ settings: { mysql: { table: 'LandingSectionTemplates' }, postgresql: { table: 'LandingSectionTemplates' } } }),
    __metadata("design:paramtypes", [Object])
], LandingSectionTemplate);
//# sourceMappingURL=landing-section-template.model.js.map