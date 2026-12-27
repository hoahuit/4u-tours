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
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const core_1 = require("@loopback/core");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const repositories_1 = require("../repositories");
const JWT_SECRET = process.env.JWT_SECRET || '4U_RETREAT_ENTERPRISE_SECRET_KEY_2026';
let UserController = class UserController {
    constructor(userRepository, request) {
        this.userRepository = userRepository;
        this.request = request;
    }
    verifySuperAdmin() {
        const authHeader = this.request.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new rest_1.HttpErrors.Unauthorized('Yêu cầu đăng nhập quản trị viên.');
        }
        const token = authHeader.replace('Bearer ', '').trim();
        try {
            const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
            if (decoded.role !== 'superadmin') {
                throw new rest_1.HttpErrors.Forbidden('Chỉ Quản trị viên tối cao (Super Admin) mới có quyền thực hiện chức năng này.');
            }
            return decoded;
        }
        catch (err) {
            if (err instanceof rest_1.HttpErrors.HttpError)
                throw err;
            throw new rest_1.HttpErrors.Unauthorized('Token không hợp lệ hoặc đã hết hạn.');
        }
    }
    async find() {
        this.verifySuperAdmin();
        const users = await this.userRepository.find({
            order: ['id ASC'],
        });
        return users.map(u => ({
            id: u.id,
            username: u.username,
            email: u.email,
            fullName: u.fullName,
            role: u.role || 'consultant',
            avatar: u.avatar,
            isActive: u.isActive ? true : false,
            createdAt: u.createdAt,
            lastLoginAt: u.lastLoginAt,
        }));
    }
    async create(userData) {
        this.verifySuperAdmin();
        const username = String(userData.username || '').trim().toLowerCase();
        const email = String(userData.email || '').trim().toLowerCase();
        if (!username || !email || !userData.password || !userData.fullName) {
            throw new rest_1.HttpErrors.BadRequest('Vui lòng điền đầy đủ tên đăng nhập, email, họ tên và mật khẩu.');
        }
        // Check duplicate
        const existing = await this.userRepository.find({
            where: {
                or: [{ username }, { email }],
            },
        });
        if (existing.length > 0) {
            throw new rest_1.HttpErrors.Conflict('Tên đăng nhập hoặc email đã tồn tại trong hệ thống.');
        }
        const hashedPassword = await bcryptjs_1.default.hash(userData.password, 10);
        const nowIso = new Date().toISOString();
        const created = await this.userRepository.create({
            username,
            email,
            password: hashedPassword,
            fullName: userData.fullName.trim(),
            role: userData.role || 'consultant',
            avatar: userData.avatar || '',
            isActive: userData.isActive !== false,
            createdAt: nowIso,
            lastLoginAt: '',
        });
        return {
            id: created.id,
            username: created.username,
            email: created.email,
            fullName: created.fullName,
            role: created.role,
            avatar: created.avatar,
            isActive: created.isActive,
            createdAt: created.createdAt,
            lastLoginAt: created.lastLoginAt,
        };
    }
    async updateById(id, userData) {
        this.verifySuperAdmin();
        const updateData = {};
        if (userData.fullName)
            updateData.fullName = userData.fullName.trim();
        if (userData.email)
            updateData.email = userData.email.trim().toLowerCase();
        if (userData.role)
            updateData.role = userData.role;
        if (userData.avatar !== undefined)
            updateData.avatar = userData.avatar;
        if (userData.isActive !== undefined)
            updateData.isActive = userData.isActive;
        if (userData.password && userData.password.trim().length > 0) {
            updateData.password = await bcryptjs_1.default.hash(userData.password.trim(), 10);
        }
        await this.userRepository.updateById(id, updateData);
    }
    async deleteById(id) {
        const currentAdmin = this.verifySuperAdmin();
        if (currentAdmin.id === id) {
            throw new rest_1.HttpErrors.BadRequest('Bạn không thể tự xóa tài khoản của chính mình.');
        }
        await this.userRepository.deleteById(id);
    }
};
exports.UserController = UserController;
__decorate([
    (0, rest_1.get)('/users'),
    (0, rest_1.response)(200, {
        description: 'Get all users in system',
        content: { 'application/json': { schema: { type: 'array' } } },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UserController.prototype, "find", null);
__decorate([
    (0, rest_1.post)('/users'),
    (0, rest_1.response)(200, {
        description: 'Create a new user account with specified role',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, (0, rest_1.requestBody)({
        required: true,
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    required: ['username', 'email', 'password', 'fullName', 'role'],
                    properties: {
                        username: { type: 'string' },
                        email: { type: 'string' },
                        password: { type: 'string' },
                        fullName: { type: 'string' },
                        role: { type: 'string', enum: ['superadmin', 'manager', 'consultant', 'editor'] },
                        avatar: { type: 'string' },
                        isActive: { type: 'boolean' },
                    },
                },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "create", null);
__decorate([
    (0, rest_1.put)('/users/{id}'),
    (0, rest_1.response)(204, {
        description: 'Update user profile, role, status or reset password',
    }),
    __param(0, rest_1.param.path.number('id')),
    __param(1, (0, rest_1.requestBody)({
        required: true,
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    properties: {
                        fullName: { type: 'string' },
                        email: { type: 'string' },
                        role: { type: 'string', enum: ['superadmin', 'manager', 'consultant', 'editor'] },
                        avatar: { type: 'string' },
                        isActive: { type: 'boolean' },
                        password: { type: 'string' },
                    },
                },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number, Object]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "updateById", null);
__decorate([
    (0, rest_1.del)('/users/{id}'),
    (0, rest_1.response)(204, {
        description: 'Delete user account',
    }),
    __param(0, rest_1.param.path.number('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Number]),
    __metadata("design:returntype", Promise)
], UserController.prototype, "deleteById", null);
exports.UserController = UserController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.UserRepository)),
    __param(1, (0, core_1.inject)(rest_1.RestBindings.Http.REQUEST)),
    __metadata("design:paramtypes", [repositories_1.UserRepository, Object])
], UserController);
//# sourceMappingURL=user.controller.js.map