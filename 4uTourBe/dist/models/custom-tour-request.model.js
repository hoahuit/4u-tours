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
exports.CustomTourRequest = void 0;
const repository_1 = require("@loopback/repository");
let CustomTourRequest = class CustomTourRequest extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.CustomTourRequest = CustomTourRequest;
__decorate([
    (0, repository_1.property)({
        type: 'number',
        id: true,
        generated: true,
    }),
    __metadata("design:type", Number)
], CustomTourRequest.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'requestCode' }, postgresql: { columnName: 'requestCode' },
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "requestCode", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerName' }, postgresql: { columnName: 'customerName' },
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "customerName", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: true,
        mysql: { columnName: 'customerPhone' }, postgresql: { columnName: 'customerPhone' },
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "customerPhone", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'customerEmail' }, postgresql: { columnName: 'customerEmail' },
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "customerEmail", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        default: 'Sáng (8h - 12h)',
        mysql: { columnName: 'preferredCallTime' }, postgresql: { columnName: 'preferredCallTime' },
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "preferredCallTime", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "destination", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: false,
        default: 3,
        mysql: { columnName: 'durationDays' }, postgresql: { columnName: 'durationDays' },
    }),
    __metadata("design:type", Number)
], CustomTourRequest.prototype, "durationDays", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: false,
        default: 2,
        mysql: { columnName: 'numberOfGuests' }, postgresql: { columnName: 'numberOfGuests' },
    }),
    __metadata("design:type", Number)
], CustomTourRequest.prototype, "numberOfGuests", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'number',
        required: false,
        mysql: { columnName: 'budgetPerPerson' }, postgresql: { columnName: 'budgetPerPerson' },
    }),
    __metadata("design:type", Number)
], CustomTourRequest.prototype, "budgetPerPerson", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'travelStyle' }, postgresql: { columnName: 'travelStyle' },
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "travelStyle", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'departureMonth' }, postgresql: { columnName: 'departureMonth' },
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "departureMonth", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        required: false,
        mysql: { columnName: 'specialRequests' }, postgresql: { columnName: 'specialRequests' },
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "specialRequests", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        default: 'Chưa tư vấn',
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "status", void 0);
__decorate([
    (0, repository_1.property)({
        type: 'string',
        defaultFn: 'now',
        mysql: { columnName: 'createdAt' }, postgresql: { columnName: 'createdAt' },
    }),
    __metadata("design:type", String)
], CustomTourRequest.prototype, "createdAt", void 0);
exports.CustomTourRequest = CustomTourRequest = __decorate([
    (0, repository_1.model)({
        settings: {
            mysql: { table: 'CustomTourRequests' }, postgresql: { table: 'CustomTourRequests' },
            strict: false,
        },
    }),
    __metadata("design:paramtypes", [Object])
], CustomTourRequest);
//# sourceMappingURL=custom-tour-request.model.js.map