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
exports.AboutController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const repositories_1 = require("../repositories");
let AboutController = class AboutController {
    constructor(aboutRepository) {
        this.aboutRepository = aboutRepository;
    }
    async find() {
        const list = await this.aboutRepository.find();
        return list[0] || null;
    }
    async update(aboutData) {
        const list = await this.aboutRepository.find();
        if (list[0] && list[0].id) {
            await this.aboutRepository.updateById(list[0].id, aboutData);
            return this.aboutRepository.findById(list[0].id);
        }
        else {
            return this.aboutRepository.create({
                companyName: aboutData.companyName || '4U Tours & Retreats International',
                tagline: aboutData.tagline || 'Kiến Tạo Những Hành Trình Phục Hồi Thân Tâm',
                story: aboutData.story || '',
                vision: aboutData.vision || '',
                mission: aboutData.mission || '',
            });
        }
    }
};
exports.AboutController = AboutController;
__decorate([
    (0, rest_1.get)('/about'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AboutController.prototype, "find", null);
__decorate([
    (0, rest_1.patch)('/about'),
    __param(0, (0, rest_1.requestBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AboutController.prototype, "update", null);
exports.AboutController = AboutController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.AboutRepository)),
    __metadata("design:paramtypes", [repositories_1.AboutRepository])
], AboutController);
//# sourceMappingURL=about.controller.js.map