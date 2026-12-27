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
exports.About = void 0;
const repository_1 = require("@loopback/repository");
let About = class About extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.About = About;
__decorate([
    (0, repository_1.property)({ type: 'number', id: true, generated: true }),
    __metadata("design:type", Number)
], About.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { columnName: 'companyName' }, postgresql: { columnName: 'companyName' } }),
    __metadata("design:type", String)
], About.prototype, "companyName", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], About.prototype, "tagline", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], About.prototype, "story", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], About.prototype, "vision", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], About.prototype, "mission", void 0);
exports.About = About = __decorate([
    (0, repository_1.model)({ settings: { mysql: { table: 'About' }, postgresql: { table: 'About' } } }),
    __metadata("design:paramtypes", [Object])
], About);
//# sourceMappingURL=about.model.js.map