import { inject } from '@loopback/core';
import {
  Count,
  CountSchema,
  Filter,
  FilterExcludingWhere,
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
  RestBindings,
  Response,
} from '@loopback/rest';
import fs from 'fs';
import { Product } from '../models';
import {
  ProductRepository,
  ProductImageRepository,
  ProductSpecificationRepository,
} from '../repositories';
import { importProductsFromExcel, resolveFilePath } from '../services';

const DEFAULT_PRODUCT_INCLUDE = [
  { relation: 'productImages', scope: { order: ['orderIndex ASC'] } },
  { relation: 'productSpecifications', scope: { order: ['orderIndex ASC'] } },
];

function safeJsonParse(val: any): any {
  if (val === null || val === undefined) return val;
  if (typeof val !== 'string') return val;
  const trimmed = val.trim();
  if (!trimmed.startsWith('[') && !trimmed.startsWith('{')) return val;
  try {
    return JSON.parse(trimmed);
  } catch {
    return val;
  }
}

function enrichProductResponse(product: any): any {
  if (!product) return product;
  const jsonFields = ['gallery', 'specifications'];
  for (const field of jsonFields) {
    if (product[field] && typeof product[field] === 'string') {
      product[field] = safeJsonParse(product[field]);
    }
  }
  return product;
}

export class ProductController {
  constructor(
    @repository(ProductRepository) public productRepository: ProductRepository,
    @repository(ProductImageRepository) public productImageRepo: ProductImageRepository,
    @repository(ProductSpecificationRepository) public productSpecRepo: ProductSpecificationRepository,
  ) {}

  private async upsertProductChildren(productId: number, dto: any): Promise<void> {
    if (Array.isArray(dto.productImages)) {
      await this.productImageRepo.deleteAll({ productId });
      for (let i = 0; i < dto.productImages.length; i++) {
        const item = dto.productImages[i];
        const imageUrl = typeof item === 'string' ? item : (item.imageUrl || item.url || '');
        if (!imageUrl) continue;
        await this.productImageRepo.create({
          productId,
          imageUrl,
          caption: typeof item === 'object' ? (item.caption || '') : '',
          orderIndex: typeof item === 'object' ? (item.orderIndex ?? i) : i,
        });
      }
    }

    if (Array.isArray(dto.productSpecifications)) {
      await this.productSpecRepo.deleteAll({ productId });
      for (let i = 0; i < dto.productSpecifications.length; i++) {
        const item = dto.productSpecifications[i];
        if (!item.specKey) continue;
        await this.productSpecRepo.create({
          productId,
          specKey: item.specKey || item.key || '',
          specValue: item.specValue || item.value || '',
          orderIndex: item.orderIndex ?? i,
        });
      }
    }
  }

  @get('/products/download-template')
  @response(200, {
    description: 'Download kollection4u-update.xlsx template',
  })
  async downloadTemplate(
    @inject(RestBindings.Http.RESPONSE) res: Response,
  ): Promise<any> {
    const filePath = resolveFilePath(undefined, 'kollection4u-update.xlsx');
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
    res.setHeader('Content-Disposition', 'attachment; filename="kollection4u-update.xlsx"');
    const fileStream = fs.createReadStream(filePath);
    return fileStream.pipe(res);
  }

  @post('/products/import-excel')
  @response(200, {
    description: 'Import or update products from kollection4u-update.xlsx or base64 payload',
    content: { 'application/json': { schema: { type: 'object' } } },
  })
  async importExcel(
    @requestBody({
      content: {
        'application/json': {
          schema: {
            type: 'object',
            properties: {
              filePath: { type: 'string' },
              fileData: { type: 'string' },
              filename: { type: 'string' },
            },
          },
        },
      },
    })
    body?: { filePath?: string; fileData?: string; filename?: string },
  ): Promise<any> {
    return importProductsFromExcel(body?.filePath, body?.fileData);
  }

  @post('/products')
  @response(200, {
    description: 'Product model instance',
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
    product: any,
  ): Promise<Product> {
    const { productImages, productSpecifications, ...productData } = product;
    const created = await this.productRepository.create(productData);
    if (created.id) {
      await this.upsertProductChildren(created.id, product);
    }
    const result = await this.productRepository.findById(created.id!, { include: DEFAULT_PRODUCT_INCLUDE });
    return enrichProductResponse(result);
  }

  @get('/products/count')
  @response(200, {
    description: 'Product model count',
    content: { 'application/json': { schema: CountSchema } },
  })
  async count(
    @param.where(Product) where?: Where<Product>,
  ): Promise<Count> {
    return this.productRepository.count(where);
  }

  @get('/products')
  @response(200, {
    description: 'Array of Product model instances with relations',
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
    @param.filter(Product) filter?: Filter<Product>,
  ): Promise<Product[]> {
    const effectiveFilter: Filter<Product> = {
      ...filter,
      include: filter?.include ?? DEFAULT_PRODUCT_INCLUDE,
      order: filter?.order ?? ['id DESC'],
    };
    const products = await this.productRepository.find(effectiveFilter);
    return products.map(enrichProductResponse);
  }

  @get('/products/{id}')
  @response(200, {
    description: 'Product model instance',
    content: {
      'application/json': {
        schema: { type: 'object' },
      },
    },
  })
  async findById(
    @param.path.number('id') id: number,
    @param.filter(Product, { exclude: 'where' }) filter?: FilterExcludingWhere<Product>,
  ): Promise<Product> {
    const effectiveFilter: FilterExcludingWhere<Product> = {
      ...filter,
      include: filter?.include ?? DEFAULT_PRODUCT_INCLUDE,
    };
    const product = await this.productRepository.findById(id, effectiveFilter);
    return enrichProductResponse(product);
  }

  @get('/products/slug/{slug}')
  @response(200, {
    description: 'Product model instance by slug',
    content: {
      'application/json': {
        schema: { type: 'object' },
      },
    },
  })
  async findBySlug(
    @param.path.string('slug') slug: string,
  ): Promise<Product | null> {
    const products = await this.productRepository.find({
      where: { slug },
      include: DEFAULT_PRODUCT_INCLUDE,
    });
    if (products.length > 0) return enrichProductResponse(products[0]);
    return null;
  }

  @patch('/products/{id}')
  @response(200, {
    description: 'Product PATCH success',
    content: { 'application/json': { schema: { type: 'object' } } },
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
    product: any,
  ): Promise<Product> {
    const { productImages, productSpecifications, ...productData } = product;
    if (productData.id) delete productData.id;
    await this.productRepository.updateById(id, productData);
    await this.upsertProductChildren(id, product);
    const result = await this.productRepository.findById(id, { include: DEFAULT_PRODUCT_INCLUDE });
    return enrichProductResponse(result);
  }

  @del('/products/{id}')
  @response(204, {
    description: 'Product DELETE success',
  })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.productImageRepo.deleteAll({ productId: num });
      await this.productSpecRepo.deleteAll({ productId: num });
      await this.productRepository.deleteById(num);
    } else {
      const existing = await this.productRepository.find({ where: { slug: id } });
      if (existing && existing.length > 0 && existing[0].id) {
        const productId = existing[0].id;
        await this.productImageRepo.deleteAll({ productId });
        await this.productSpecRepo.deleteAll({ productId });
        await this.productRepository.deleteById(productId);
      }
    }
  }
}
