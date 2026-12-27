import {
  Count,
  CountSchema,
  Filter,
  repository,
  Where,
} from '@loopback/repository';
import {
  post,
  param,
  get,
  patch,
  del,
  requestBody,
  response,
} from '@loopback/rest';
import { MenuCategory } from '../models';
import { MenuCategoryRepository } from '../repositories';

function formatCategoryOut(cat: MenuCategory): any {
  if (!cat) return cat;
  const raw: any = typeof (cat as any).toJSON === 'function' ? (cat as any).toJSON() : { ...cat };
  if (typeof raw.subItems === 'string') {
    try {
      raw.subItems = JSON.parse(raw.subItems);
    } catch {
      raw.subItems = [];
    }
  } else if (!raw.subItems) {
    raw.subItems = [];
  }
  return raw;
}

function sanitizeCategoryIn(cat: any): any {
  const payload = { ...cat };
  if (payload.subItems !== undefined && payload.subItems !== null) {
    if (typeof payload.subItems === 'object') {
      payload.subItems = JSON.stringify(payload.subItems);
    }
  }
  return payload;
}

export class MenuCategoryController {
  constructor(
    @repository(MenuCategoryRepository)
    public menuCategoryRepository: MenuCategoryRepository,
  ) {}

  @post('/menu-categories')
  @response(200, {
    description: 'MenuCategory model instance',
    content: { 'application/json': { schema: { type: 'object' } } },
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: { type: 'object', additionalProperties: true },
        },
      },
    })
    menuCategory: Omit<MenuCategory, 'id'>,
  ): Promise<any> {
    const payload = sanitizeCategoryIn(menuCategory);
    const created = await this.menuCategoryRepository.create(payload);
    return formatCategoryOut(created);
  }

  @get('/menu-categories/count')
  @response(200, {
    description: 'MenuCategory model count',
    content: { 'application/json': { schema: CountSchema } },
  })
  async count(
    @param.where(MenuCategory) where?: Where<MenuCategory>,
  ): Promise<Count> {
    return this.menuCategoryRepository.count(where);
  }

  @get('/menu-categories')
  @response(200, {
    description: 'Array of MenuCategory model instances',
    content: {
      'application/json': {
        schema: {
          type: 'array',
          items: { type: 'object' },
        },
      },
    },
  })
  async find(
    @param.filter(MenuCategory) filter?: Filter<MenuCategory>,
  ): Promise<any[]> {
    const list = await this.menuCategoryRepository.find(filter || { order: ['orderIndex ASC', 'id ASC'] });
    return list.map(formatCategoryOut);
  }

  @get('/menu-categories/{id}')
  @response(200, {
    description: 'MenuCategory model instance',
    content: {
      'application/json': {
        schema: { type: 'object' },
      },
    },
  })
  async findById(
    @param.path.number('id') id: number,
  ): Promise<any> {
    const cat = await this.menuCategoryRepository.findById(id);
    return formatCategoryOut(cat);
  }

  @patch('/menu-categories/{id}')
  @response(200, {
    description: 'MenuCategory PATCH success',
  })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody({
      content: {
        'application/json': {
          schema: { type: 'object', additionalProperties: true },
        },
      },
    })
    menuCategory: Partial<MenuCategory>,
  ): Promise<any> {
    const payload = sanitizeCategoryIn(menuCategory);
    await this.menuCategoryRepository.updateById(id, payload);
    const updated = await this.menuCategoryRepository.findById(id);
    return formatCategoryOut(updated);
  }

  @del('/menu-categories/{id}')
  @response(204, {
    description: 'MenuCategory DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.menuCategoryRepository.deleteById(num);
    } else {
      const existing = await this.menuCategoryRepository.find({ where: { slug: id } });
      if (existing && existing.length > 0 && existing[0].id) {
        await this.menuCategoryRepository.deleteById(existing[0].id);
      }
    }
  }
}
