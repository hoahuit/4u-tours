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
exports.Setting = void 0;
const repository_1 = require("@loopback/repository");
let Setting = class Setting extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.Setting = Setting;
__decorate([
    (0, repository_1.property)({ type: 'number', id: true, generated: true }),
    __metadata("design:type", Number)
], Setting.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'paypalClientId' }, postgresql: { columnName: 'paypalClientId' } }),
    __metadata("design:type", String)
], Setting.prototype, "paypalClientId", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'supportHotline' }, postgresql: { columnName: 'supportHotline' } }),
    __metadata("design:type", String)
], Setting.prototype, "supportHotline", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'adminEmail' }, postgresql: { columnName: 'adminEmail' } }),
    __metadata("design:type", String)
], Setting.prototype, "adminEmail", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'seoTitle' }, postgresql: { columnName: 'seoTitle' } }),
    __metadata("design:type", String)
], Setting.prototype, "seoTitle", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'seoDescription' }, postgresql: { columnName: 'seoDescription' } }),
    __metadata("design:type", String)
], Setting.prototype, "seoDescription", void 0);
exports.Setting = Setting = __decorate([
    (0, repository_1.model)({ settings: { mysql: { table: 'Settings' }, postgresql: { table: 'Settings' } } }),
    __metadata("design:paramtypes", [Object])
], Setting);
//# sourceMappingURL=setting.model.js.map