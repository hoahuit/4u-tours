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
exports.Blog = void 0;
const repository_1 = require("@loopback/repository");
let Blog = class Blog extends repository_1.Entity {
    constructor(data) {
        super(data);
    }
};
exports.Blog = Blog;
__decorate([
    (0, repository_1.property)({ type: 'number', id: true, generated: true }),
    __metadata("design:type", Number)
], Blog.prototype, "id", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Blog.prototype, "slug", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Blog.prototype, "title", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string' }),
    __metadata("design:type", String)
], Blog.prototype, "subtitle", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true }),
    __metadata("design:type", String)
], Blog.prototype, "category", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', required: true, mysql: { columnName: 'authorName' }, postgresql: { columnName: 'authorName' } }),
    __metadata("design:type", String)
], Blog.prototype, "authorName", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'authorRole' }, postgresql: { columnName: 'authorRole' } }),
    __metadata("design:type", String)
], Blog.prototype, "authorRole", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' } }),
    __metadata("design:type", String)
], Blog.prototype, "heroImage", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', default: '5 min read', mysql: { columnName: 'readTime' }, postgresql: { columnName: 'readTime' } }),
    __metadata("design:type", String)
], Blog.prototype, "readTime", void 0);
__decorate([
    (0, repository_1.property)({ type: 'string', mysql: { columnName: 'publishedDate' }, postgresql: { columnName: 'publishedDate' } }),
    __metadata("design:type", String)
], Blog.prototype, "publishedDate", void 0);
exports.Blog = Blog = __decorate([
    (0, repository_1.model)({ settings: { mysql: { table: 'Blogs' }, postgresql: { table: 'Blogs' } } }),
    __metadata("design:paramtypes", [Object])
], Blog);
//# sourceMappingURL=blog.model.js.map