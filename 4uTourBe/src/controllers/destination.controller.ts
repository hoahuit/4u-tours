import { repository, Filter } from '@loopback/repository';
import { post, param, get, getModelSchemaRef, patch, del, requestBody, response } from '@loopback/rest';
import { Destination } from '../models';
import { DestinationRepository } from '../repositories';

export class DestinationController {
  constructor(@repository(DestinationRepository) public destinationRepository: DestinationRepository) { }

  @post('/destinations')
  async create(@requestBody() destination: Omit<Destination, 'id'>): Promise<Destination> {
    return this.destinationRepository.create(destination);
  }

  @get('/destinations')
  async find(@param.filter(Destination) filter?: Filter<Destination>): Promise<Destination[]> {
    return this.destinationRepository.find(filter);
  }

  @get('/destinations/{id}')
  async findById(@param.path.number('id') id: number): Promise<Destination> {
    return this.destinationRepository.findById(id);
  }

  @patch('/destinations/{id}')
  async updateById(@param.path.number('id') id: number, @requestBody() destination: Partial<Destination>): Promise<void> {
    await this.destinationRepository.updateById(id, destination);
  }

  @del('/destinations/{id}')
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.destinationRepository.deleteById(num);
    } else {
      const existing = await this.destinationRepository.find({ where: { slug: id } });
      if (existing && existing.length > 0 && existing[0].id) {
        await this.destinationRepository.deleteById(existing[0].id);
      }
    }
  }
}

