import { repository, Filter } from '@loopback/repository';
import { post, param, get, patch, del, requestBody } from '@loopback/rest';
import { Service } from '../models';
import { ServiceRepository } from '../repositories';

export class ServiceController {
  constructor(@repository(ServiceRepository) public serviceRepository: ServiceRepository) { }

  @post('/services')
  async create(@requestBody() service: Omit<Service, 'id'>): Promise<Service> {
    return this.serviceRepository.create(service);
  }

  @get('/services')
  async find(@param.filter(Service) filter?: Filter<Service>): Promise<Service[]> {
    return this.serviceRepository.find(filter);
  }

  @get('/services/{id}')
  async findById(@param.path.number('id') id: number): Promise<Service> {
    return this.serviceRepository.findById(id);
  }

  @patch('/services/{id}')
  async updateById(@param.path.number('id') id: number, @requestBody() service: Partial<Service>): Promise<void> {
    await this.serviceRepository.updateById(id, service);
  }

  @del('/services/{id}')
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.serviceRepository.deleteById(num);
    } else {
      const existing = await this.serviceRepository.find({ where: { slug: id } });
      if (existing && existing.length > 0 && existing[0].id) {
        await this.serviceRepository.deleteById(existing[0].id);
      }
    }
  }
}

