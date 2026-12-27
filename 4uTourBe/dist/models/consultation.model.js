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
exports.Consultation = void 0;
const repository_1 = require("@loopback/repository");
let Consultation = class Consultation extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.Consultation = Consultation;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], Consultation.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerName' }, postgresql: { columnName: 'customerName' },
    }),
    __metadata("design:type", String)
], Consultation.prototype, "customerName", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerPhone' }, postgresql: { columnName: 'customerPhone' },
    }),
    __metadata("design:type", String)
], Consultation.prototype, "customerPhone", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'customerEmail' }, postgresql: { columnName: 'customerEmail' },
    }),
    __metadata("design:type", String)
], Consultation.prototype, "customerEmail", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        default: 'Sáng (8h - 12h)',
        mysql: { columnName: 'preferredCallTime' }, postgresql: { columnName: 'preferredCallTime' },
    }),
    __metadata("design:type", String)
], Consultation.prototype, "preferredCallTime", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'tourName' }, postgresql: { columnName: 'tourName' },
    }),
    __metadata("design:type", String)
], Consultation.prototype, "tourName", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
    }),
    __metadata("design:type", String)
], Consultation.prototype, "note", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        default: 'Chưa tư vấn',
    }),
    __metadata("design:type", String)
], Consultation.prototype, "status", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        defaultFn: 'now',
        mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' },
    }),
    __metadata("design:type", String)
], Consultation.prototype, "createdAt", void 0);
exports.Consultation = Consultation = __decorate([
    (0, repository_1.model)({
        settings: {
            mysql: { table: 'Consultations' }, postgresql: { table: 'Consultations' },
            strict: false,
        },
    }),
    __metadata("design:paramtypes", [Object])
], Consultation);
//# sourceMappingURL=consultation.model.js.map