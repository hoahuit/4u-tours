import { repository, Filter } from '@loopback/repository';
import { post, param, get, getModelSchemaRef, patch, del, requestBody, response } from '@loopback/rest';
import { Blog } from '../models';
import { BlogRepository } from '../repositories';

export class BlogController {
  constructor(@repository(BlogRepository) public blogRepository: BlogRepository) { }

  @post('/blogs')
  @response(200, { description: 'Blog created', content: { 'application/json': { schema: getModelSchemaRef(Blog) } } })
  async create(@requestBody() blog: Omit<Blog, 'id'>): Promise<Blog> {
    return this.blogRepository.create(blog);
  }

  @get('/blogs')
  @response(200, { description: 'Array of Blogs', content: { 'application/json': { schema: { type: 'array', items: getModelSchemaRef(Blog) } } } })
  async find(@param.filter(Blog) filter?: Filter<Blog>): Promise<Blog[]> {
    return this.blogRepository.find(filter);
  }

  @get('/blogs/{id}')
  @response(200, { description: 'Blog instance', content: { 'application/json': { schema: getModelSchemaRef(Blog) } } })
  async findById(@param.path.number('id') id: number): Promise<Blog> {
    return this.blogRepository.findById(id);
  }

  @patch('/blogs/{id}')
  @response(204, { description: 'Blog PATCH success' })
  async updateById(@param.path.number('id') id: number, @requestBody() blog: Partial<Blog>): Promise<void> {
    await this.blogRepository.updateById(id, blog);
  }

  @del('/blogs/{id}')
  @response(204, { description: 'Blog DELETE success' })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.blogRepository.deleteById(num);
    } else {
      const existing = await this.blogRepository.find({ where: { slug: id } });
      if (existing && existing.length > 0 && existing[0].id) {
        await this.blogRepository.deleteById(existing[0].id);
      }
    }
  }
}

