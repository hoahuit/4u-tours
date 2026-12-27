import { repository, Filter } from '@loopback/repository';
import { post, param, get, patch, del, requestBody } from '@loopback/rest';
import { Partner } from '../models';
import { PartnerRepository } from '../repositories';

export class PartnerController {
  constructor(@repository(PartnerRepository) public partnerRepository: PartnerRepository) {}

  @post('/partners')
  async create(@requestBody() partner: Omit<Partner, 'id'>): Promise<Partner> {
    return this.partnerRepository.create(partner);
  }

  @get('/partners')
  async find(@param.filter(Partner) filter?: Filter<Partner>): Promise<Partner[]> {
    return this.partnerRepository.find(filter);
  }

  @get('/partners/{id}')
  async findById(@param.path.number('id') id: number): Promise<Partner> {
    return this.partnerRepository.findById(id);
  }

  @patch('/partners/{id}')
  async updateById(@param.path.number('id') id: number, @requestBody() partner: Partial<Partner>): Promise<void> {
    await this.partnerRepository.updateById(id, partner);
  }

  @del('/partners/{id}')
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.partnerRepository.deleteById(num);
    }
  }
}

