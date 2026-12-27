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
exports.AuthController = void 0;
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const core_1 = require("@loopback/core");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const repositories_1 = require("../repositories");
const JWT_SECRET = process.env.JWT_SECRET || '4U_RETREAT_ENTERPRISE_SECRET_KEY_2026';
let AuthController = class AuthController {
    constructor(userRepository, request) {
        this.userRepository = userRepository;
        this.request = request;
    }
    async login(credentials) {
        const rawIdentifier = credentials.usernameOrEmail || credentials.username || credentials.email;
        const identifier = String(rawIdentifier || '').trim().toLowerCase();
        const password = credentials.password;
        if (!identifier || !password) {
            throw new rest_1.HttpErrors.BadRequest('Vui lòng nhập tên tài khoản/email và mật khẩu.');
        }
        // Find user by username or email
        const users = await this.userRepository.find({
            where: {
                or: [
                    { username: identifier },
                    { email: identifier },
                ],
            },
        });
        const user = users[0];
        if (!user) {
            throw new rest_1.HttpErrors.Unauthorized('Tên tài khoản hoặc mật khẩu không chính xác.');
        }
        if (user.isActive === false) {
            throw new rest_1.HttpErrors.Forbidden('Tài khoản của bạn đã bị tạm khóa. Vui lòng liên hệ Quản trị viên tối cao (Super Admin).');
        }
        // Compare bcrypt password
        const isPasswordValid = await bcryptjs_1.default.compare(password, user.password);
        if (!isPasswordValid) {
            throw new rest_1.HttpErrors.Unauthorized('Tên tài khoản hoặc mật khẩu không chính xác.');
        }
        // Update lastLoginAt
        const nowIso = new Date().toISOString();
        await this.userRepository.updateById(user.id, { lastLoginAt: nowIso });
        // Payload for JWT
        const payload = {
            id: user.id,
            username: user.username,
            email: user.email,
            fullName: user.fullName,
            role: user.role || 'consultant',
        };
        const token = jsonwebtoken_1.default.sign(payload, JWT_SECRET, { expiresIn: '7d' });
        return {
            token,
            user: {
                id: user.id,
                username: user.username,
                email: user.email,
                fullName: user.fullName,
                role: user.role || 'consultant',
                avatar: user.avatar,
                isActive: user.isActive ? true : false,
                createdAt: user.createdAt,
                lastLoginAt: nowIso,
            },
        };
    }
    async getMe() {
        const authHeader = this.request.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new rest_1.HttpErrors.Unauthorized('Chưa đăng nhập hoặc phiên làm việc đã hết hạn.');
        }
        const token = authHeader.replace('Bearer ', '').trim();
        try {
            const decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
            const user = await this.userRepository.findById(decoded.id);
            if (!user || user.isActive === false) {
                throw new rest_1.HttpErrors.Unauthorized('Tài khoản không tồn tại hoặc đã bị vô hiệu hóa.');
            }
            return {
                user: {
                    id: user.id,
                    username: user.username,
                    email: user.email,
                    fullName: user.fullName,
                    role: user.role || 'consultant',
                    avatar: user.avatar,
                    isActive: user.isActive ? true : false,
                    createdAt: user.createdAt,
                    lastLoginAt: user.lastLoginAt,
                },
            };
        }
        catch (err) {
            throw new rest_1.HttpErrors.Unauthorized('Phiên đăng nhập không hợp lệ hoặc đã hết hạn.');
        }
    }
    async changePassword(body) {
        const authHeader = this.request.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            throw new rest_1.HttpErrors.Unauthorized('Chưa đăng nhập hoặc phiên làm việc đã hết hạn.');
        }
        const token = authHeader.replace('Bearer ', '').trim();
        let decoded;
        try {
            decoded = jsonwebtoken_1.default.verify(token, JWT_SECRET);
        }
        catch {
            throw new rest_1.HttpErrors.Unauthorized('Phiên đăng nhập không hợp lệ.');
        }
        const user = await this.userRepository.findById(decoded.id);
        if (!user) {
            throw new rest_1.HttpErrors.NotFound('Không tìm thấy người dùng.');
        }
        const isMatch = await bcryptjs_1.default.compare(body.currentPassword, user.password);
        if (!isMatch) {
            throw new rest_1.HttpErrors.BadRequest('Mật khẩu hiện tại không chính xác.');
        }
        if (!body.newPassword || body.newPassword.length < 6) {
            throw new rest_1.HttpErrors.BadRequest('Mật khẩu mới phải có ít nhất 6 ký tự.');
        }
        const hashedNewPassword = await bcryptjs_1.default.hash(body.newPassword, 10);
        await this.userRepository.updateById(user.id, { password: hashedNewPassword });
        return {
            success: true,
            message: 'Đổi mật khẩu thành công.',
        };
    }
};
exports.AuthController = AuthController;
__decorate([
    (0, rest_1.post)('/auth/login'),
    (0, rest_1.response)(200, {
        description: 'Admin Login endpoint returning JWT Token and User profile',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, (0, rest_1.requestBody)({
        required: true,
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    required: ['password'],
                    properties: {
                        username: { type: 'string' },
                        email: { type: 'string' },
                        usernameOrEmail: { type: 'string' },
                        password: { type: 'string' },
                    },
                },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "login", null);
__decorate([
    (0, rest_1.get)('/auth/me'),
    (0, rest_1.response)(200, {
        description: 'Get current logged in user profile from JWT token',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "getMe", null);
__decorate([
    (0, rest_1.post)('/auth/change-password'),
    (0, rest_1.response)(200, {
        description: 'Change password for currently authenticated user',
        content: { 'application/json': { schema: { type: 'object' } } },
    }),
    __param(0, (0, rest_1.requestBody)({
        required: true,
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    required: ['currentPassword', 'newPassword'],
                    properties: {
                        currentPassword: { type: 'string' },
                        newPassword: { type: 'string' },
                    },
                },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], AuthController.prototype, "changePassword", null);
exports.AuthController = AuthController = __decorate([
    __param(0, (0, repository_1.repository)(repositories_1.UserRepository)),
    __param(1, (0, core_1.inject)(rest_1.RestBindings.Http.REQUEST)),
    __metadata("design:paramtypes", [repositories_1.UserRepository, Object])
], AuthController);
//# sourceMappingURL=auth.controller.js.map