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
exports.SettingController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const repositories_1 = require("../repositories");
let SettingController = class SettingController {
    constructor(settingRepository) {
        this.settingRepository = settingRepository;
    }
    async find() {
        const list = await this.settingRepository.find();
        return list[0] || null;
    }
    async update(settingData) {
        const list = await this.settingRepository.find();
        if (list[0] && list[0].id) {
            await this.settingRepository.updateById(list[0].id, settingData);
            return this.settingRepository.findById(list[0].id);
        }
        else {
            return this.settingRepository.create(settingData);
        }
    }
};
exports.SettingController = SettingController;
__decorate([
    (0, rest_1.get)('/settings'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], SettingController.prototype, "find", null);
__decorate([
    (0, rest_1.patch)('/settings'),
    __param(0, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], SettingController.prototype, "update", null);
exports.SettingController = SettingController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.SettingRepository)),
    __metadata("design:paramtypes", [repositories_1.SettingRepository])
], SettingController);
//# sourceMappingURL=setting.controller.js.map