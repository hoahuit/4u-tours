import { repository } from '@loopback/repository';
import {
  post,
  param,
  get,
  put,
  del,
  requestBody,
  response,
  RestBindings,
  Request,
  HttpErrors,
} from '@loopback/rest';
import { inject } from '@loopback/core';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../models';
import { UserRepository } from '../repositories';

const JWT_SECRET = process.env.JWT_SECRET || '4U_RETREAT_ENTERPRISE_SECRET_KEY_2026';

export class UserController {
  constructor(
    @repository(UserRepository)
    public userRepository: UserRepository,
    @inject(RestBindings.Http.REQUEST)
    private request: Request,
  ) {}

  private verifySuperAdmin(): any {
    const authHeader = this.request.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new HttpErrors.Unauthorized('Yêu cầu đăng nhập quản trị viên.');
    }
    const token = authHeader.replace('Bearer ', '').trim();
    try {
      const decoded = jwt.verify(token, JWT_SECRET) as any;
      if (decoded.role !== 'superadmin') {
        throw new HttpErrors.Forbidden('Chỉ Quản trị viên tối cao (Super Admin) mới có quyền thực hiện chức năng này.');
      }
      return decoded;
    } catch (err: any) {
      if (err instanceof HttpErrors.HttpError) throw err;
      throw new HttpErrors.Unauthorized('Token không hợp lệ hoặc đã hết hạn.');
    }
  }

  @get('/users')
  @response(200, {
    description: 'Get all users in system',
    content: { 'application/json': { schema: { type: 'array' } } },
  })
  async find(): Promise<Omit<User, 'password'>[]> {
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
    })) as any;
  }

  @post('/users')
  @response(200, {
    description: 'Create a new user account with specified role',
    content: { 'application/json': { schema: { type: 'object' } } },
  })
  async create(
    @requestBody({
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
    })
    userData: {
      username: string;
      email: string;
      password: string;
      fullName: string;
      role: string;
      avatar?: string;
      isActive?: boolean;
    },
  ): Promise<Omit<User, 'password'>> {
    this.verifySuperAdmin();

    const username = String(userData.username || '').trim().toLowerCase();
    const email = String(userData.email || '').trim().toLowerCase();

    if (!username || !email || !userData.password || !userData.fullName) {
      throw new HttpErrors.BadRequest('Vui lòng điền đầy đủ tên đăng nhập, email, họ tên và mật khẩu.');
    }

    // Check duplicate
    const existing = await this.userRepository.find({
      where: {
        or: [{ username }, { email }],
      },
    });

    if (existing.length > 0) {
      throw new HttpErrors.Conflict('Tên đăng nhập hoặc email đã tồn tại trong hệ thống.');
    }

    const hashedPassword = await bcrypt.hash(userData.password, 10);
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
    } as any;
  }

  @put('/users/{id}')
  @response(204, {
    description: 'Update user profile, role, status or reset password',
  })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody({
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
    })
    userData: Partial<User>,
  ): Promise<void> {
    this.verifySuperAdmin();

    const updateData: any = {};
    if (userData.fullName) updateData.fullName = userData.fullName.trim();
    if (userData.email) updateData.email = userData.email.trim().toLowerCase();
    if (userData.role) updateData.role = userData.role;
    if (userData.avatar !== undefined) updateData.avatar = userData.avatar;
    if (userData.isActive !== undefined) updateData.isActive = userData.isActive;

    if (userData.password && userData.password.trim().length > 0) {
      updateData.password = await bcrypt.hash(userData.password.trim(), 10);
    }

    await this.userRepository.updateById(id, updateData);
  }

  @del('/users/{id}')
  @response(204, {
    description: 'Delete user account',
  })
  async deleteById(
    @param.path.number('id') id: number,
  ): Promise<void> {
    const currentAdmin = this.verifySuperAdmin();
    if (currentAdmin.id === id) {
      throw new HttpErrors.BadRequest('Bạn không thể tự xóa tài khoản của chính mình.');
    }
    await this.userRepository.deleteById(id);
  }
}
