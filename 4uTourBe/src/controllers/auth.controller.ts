import { repository } from '@loopback/repository';
import {
  post,
  get,
  requestBody,
  response,
  RestBindings,
  Request,
  HttpErrors
} from '@loopback/rest';
import { inject } from '@loopback/core';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { UserRepository } from '../repositories';

const JWT_SECRET = process.env.JWT_SECRET || '4U_RETREAT_ENTERPRISE_SECRET_KEY_2026';

export class AuthController {
  constructor(
    @repository(UserRepository)
    public userRepository: UserRepository,
    @inject(RestBindings.Http.REQUEST)
    private request: Request,
  ) {}

  @post('/auth/login')
  @response(200, {
    description: 'Admin Login endpoint returning JWT Token and User profile',
    content: { 'application/json': { schema: { type: 'object' } } },
  })
  async login(
    @requestBody({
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
    })
    credentials: {
      username?: string;
      email?: string;
      usernameOrEmail?: string;
      password: string;
    },
  ): Promise<{ token: string; user: any }> {
    const rawIdentifier = credentials.usernameOrEmail || credentials.username || credentials.email;
    const identifier = String(rawIdentifier || '').trim().toLowerCase();
    const password = credentials.password;

    if (!identifier || !password) {
      throw new HttpErrors.BadRequest('Vui lòng nhập tên tài khoản/email và mật khẩu.');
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
      throw new HttpErrors.Unauthorized('Tên tài khoản hoặc mật khẩu không chính xác.');
    }

    if (user.isActive === false) {
      throw new HttpErrors.Forbidden('Tài khoản của bạn đã bị tạm khóa. Vui lòng liên hệ Quản trị viên tối cao (Super Admin).');
    }

    // Compare bcrypt password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      throw new HttpErrors.Unauthorized('Tên tài khoản hoặc mật khẩu không chính xác.');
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

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '7d' });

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

  @get('/auth/me')
  @response(200, {
    description: 'Get current logged in user profile from JWT token',
    content: { 'application/json': { schema: { type: 'object' } } },
  })
  async getMe(): Promise<{ user: any }> {
    const authHeader = this.request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new HttpErrors.Unauthorized('Chưa đăng nhập hoặc phiên làm việc đã hết hạn.');
    }

    const token = authHeader.replace('Bearer ', '').trim();

    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      const user = await this.userRepository.findById(decoded.id);

      if (!user || user.isActive === false) {
        throw new HttpErrors.Unauthorized('Tài khoản không tồn tại hoặc đã bị vô hiệu hóa.');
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
    } catch (err: any) {
      throw new HttpErrors.Unauthorized('Phiên đăng nhập không hợp lệ hoặc đã hết hạn.');
    }
  }

  @post('/auth/change-password')
  @response(200, {
    description: 'Change password for currently authenticated user',
    content: { 'application/json': { schema: { type: 'object' } } },
  })
  async changePassword(
    @requestBody({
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
    })
    body: {
      currentPassword: string;
      newPassword: string;
    },
  ): Promise<{ success: boolean; message: string }> {
    const authHeader = this.request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new HttpErrors.Unauthorized('Chưa đăng nhập hoặc phiên làm việc đã hết hạn.');
    }

    const token = authHeader.replace('Bearer ', '').trim();
    let decoded: any;
    try {
      decoded = jwt.verify(token, JWT_SECRET);
    } catch {
      throw new HttpErrors.Unauthorized('Phiên đăng nhập không hợp lệ.');
    }

    const user = await this.userRepository.findById(decoded.id);
    if (!user) {
      throw new HttpErrors.NotFound('Không tìm thấy người dùng.');
    }

    const isMatch = await bcrypt.compare(body.currentPassword, user.password);
    if (!isMatch) {
      throw new HttpErrors.BadRequest('Mật khẩu hiện tại không chính xác.');
    }

    if (!body.newPassword || body.newPassword.length < 6) {
      throw new HttpErrors.BadRequest('Mật khẩu mới phải có ít nhất 6 ký tự.');
    }

    const hashedNewPassword = await bcrypt.hash(body.newPassword, 10);
    await this.userRepository.updateById(user.id, { password: hashedNewPassword });

    return {
      success: true,
      message: 'Đổi mật khẩu thành công.',
    };
  }
}
