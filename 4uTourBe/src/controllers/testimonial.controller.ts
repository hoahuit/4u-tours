import { repository, Filter } from '@loopback/repository';
import { post, param, get, patch, del, requestBody } from '@loopback/rest';
import { Testimonial } from '../models';
import { TestimonialRepository } from '../repositories';

export class TestimonialController {
  constructor(@repository(TestimonialRepository) public testimonialRepository: TestimonialRepository) { }

  @post('/testimonials')
  async create(@requestBody() testimonial: Omit<Testimonial, 'id'>): Promise<Testimonial> {
    return this.testimonialRepository.create(testimonial);
  }

  @get('/testimonials')
  async find(@param.filter(Testimonial) filter?: Filter<Testimonial>): Promise<Testimonial[]> {
    return this.testimonialRepository.find(filter);
  }

  @get('/testimonials/{id}')
  async findById(@param.path.number('id') id: number): Promise<Testimonial> {
    return this.testimonialRepository.findById(id);
  }

  @patch('/testimonials/{id}')
  async updateById(@param.path.number('id') id: number, @requestBody() testimonial: Partial<Testimonial>): Promise<void> {
    await this.testimonialRepository.updateById(id, testimonial);
  }

  @del('/testimonials/{id}')
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.testimonialRepository.deleteById(num);
    }
  }
}

