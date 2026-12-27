import { repository, Filter } from '@loopback/repository';
import { post, param, get, patch, del, requestBody } from '@loopback/rest';
import { Faq } from '../models';
import { FaqRepository } from '../repositories';

export class FaqController {
  constructor(@repository(FaqRepository) public faqRepository: FaqRepository) {}

  @post('/faqs')
  async create(@requestBody() faq: Omit<Faq, 'id'>): Promise<Faq> {
    return this.faqRepository.create(faq);
  }

  @get('/faqs')
  async find(@param.filter(Faq) filter?: Filter<Faq>): Promise<Faq[]> {
    return this.faqRepository.find(filter);
  }

  @get('/faqs/{id}')
  async findById(@param.path.number('id') id: number): Promise<Faq> {
    return this.faqRepository.findById(id);
  }

  @patch('/faqs/{id}')
  async updateById(@param.path.number('id') id: number, @requestBody() faq: Partial<Faq>): Promise<void> {
    await this.faqRepository.updateById(id, faq);
  }

  @del('/faqs/{id}')
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.faqRepository.deleteById(num);
    }
  }
}

