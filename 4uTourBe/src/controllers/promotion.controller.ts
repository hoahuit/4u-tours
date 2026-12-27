import { repository, Filter } from '@loopback/repository';
import { post, param, get, patch, del, requestBody, response } from '@loopback/rest';
import { Promotion } from '../models';
import { PromotionRepository } from '../repositories';

export class PromotionController {
  constructor(@repository(PromotionRepository) public promotionRepository: PromotionRepository) {}

  @post('/promotions')
  async create(@requestBody() promotion: Omit<Promotion, 'id'>): Promise<Promotion> {
    return this.promotionRepository.create(promotion);
  }

  @get('/promotions')
  async find(@param.filter(Promotion) filter?: Filter<Promotion>): Promise<Promotion[]> {
    return this.promotionRepository.find(filter);
  }

  @get('/promotions/{id}')
  async findById(@param.path.number('id') id: number): Promise<Promotion> {
    return this.promotionRepository.findById(id);
  }

  @patch('/promotions/{id}')
  async updateById(@param.path.number('id') id: number, @requestBody() promotion: Partial<Promotion>): Promise<void> {
    await this.promotionRepository.updateById(id, promotion);
  }

  @del('/promotions/{id}')
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.promotionRepository.deleteById(num);
    }
  }

  /**
   * Validate a coupon code and return discount information.
   * Used by the booking flow to apply Giá Tri ân.
   */
  @post('/promotions/validate-code')
  @response(200, {
    description: 'Coupon validation result',
    content: {
      'application/json': {
        schema: {
          type: 'object',
          properties: {
            valid: { type: 'boolean' },
            discountPercent: { type: 'number' },
            title: { type: 'string' },
            code: { type: 'string' },
            message: { type: 'string' },
            applicableTourSlugs: { type: 'array', items: { type: 'string' } },
          },
        },
      },
    },
  })
  async validateCode(
    @requestBody({
      content: {
        'application/json': {
          schema: {
            type: 'object',
            required: ['code'],
            properties: {
              code: { type: 'string' },
              tourSlug: { type: 'string' },
              tourTitle: { type: 'string' },
            },
          },
        },
      },
    })
    body: { code: string; tourSlug?: string; tourTitle?: string },
  ): Promise<{
    valid: boolean;
    discountPercent: number;
    title: string;
    code: string;
    message?: string;
    applicableTourSlugs?: string[];
  }> {
    const inputCode = (body.code || '').trim().toUpperCase();
    if (!inputCode) {
      return { valid: false, discountPercent: 0, title: '', code: inputCode, message: 'Vui lòng nhập mã ưu đãi' };
    }

    const matchingPromotions = await this.promotionRepository.find({
      where: { code: inputCode },
    });

    if (matchingPromotions.length === 0) {
      return { valid: false, discountPercent: 0, title: '', code: inputCode, message: 'Mã ưu đãi không tồn tại' };
    }

    const promotion = matchingPromotions[0];

    // Check expiry date (format: YYYY-MM-DD or DD/MM/YYYY)
    const isExpired = this.checkPromotionExpired(promotion.expiryDate);
    if (isExpired) {
      return { valid: false, discountPercent: 0, title: promotion.title, code: inputCode, message: 'Mã ưu đãi đã hết hạn sử dụng' };
    }

    // Parse applicable tour slugs
    let parsedApplicableSlugs: string[] = [];
    if (promotion.applicableTourSlugs && typeof promotion.applicableTourSlugs === 'string') {
      const raw = promotion.applicableTourSlugs.trim();
      if (raw && raw !== 'all' && raw !== 'ALL') {
        try {
          if (raw.startsWith('[') && raw.endsWith(']')) {
            parsedApplicableSlugs = JSON.parse(raw);
          } else {
            parsedApplicableSlugs = raw.split(',').map(s => s.trim()).filter(Boolean);
          }
        } catch {
          parsedApplicableSlugs = raw.split(',').map(s => s.trim()).filter(Boolean);
        }
      }
    }

    // If restricted to specific tours, check if customer's selected tour matches
    if (parsedApplicableSlugs.length > 0) {
      const reqSlug = (body.tourSlug || '').trim().toLowerCase();
      const reqTitle = (body.tourTitle || '').trim().toLowerCase();

      if (reqSlug || reqTitle) {
        const isMatched = parsedApplicableSlugs.some(slug => {
          const s = slug.toLowerCase();
          return s === reqSlug || (reqTitle && reqTitle.includes(s)) || (s && reqSlug.includes(s));
        });

        if (!isMatched) {
          return {
            valid: false,
            discountPercent: 0,
            title: promotion.title,
            code: inputCode,
            applicableTourSlugs: parsedApplicableSlugs,
            message: 'Mã voucher này chỉ áp dụng cho một số tour nhất định, không áp dụng cho tour này.',
          };
        }
      }
    }

    const discountPercent = promotion.discountPercent ?? 0;
    return {
      valid: true,
      discountPercent,
      title: promotion.title,
      code: inputCode,
      message: parsedApplicableSlugs.length > 0 ? 'Mã ưu đãi hợp lệ cho tour này' : 'Áp dụng cho tất cả các Tour',
      applicableTourSlugs: parsedApplicableSlugs,
    };
  }

  private checkPromotionExpired(expiryDate: string): boolean {
    if (!expiryDate) return false;
    const trimmed = expiryDate.trim();
    const now = new Date();

    // Try ISO format (YYYY-MM-DD)
    const isoDate = new Date(trimmed);
    if (!isNaN(isoDate.getTime())) {
      return isoDate < now;
    }

    // Try DD/MM/YYYY format
    const dmyMatch = trimmed.match(/^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/);
    if (dmyMatch) {
      const expiry = new Date(
        parseInt(dmyMatch[3], 10),
        parseInt(dmyMatch[2], 10) - 1,
        parseInt(dmyMatch[1], 10),
        23, 59, 59,
      );
      return expiry < now;
    }

    return false;
  }
}
