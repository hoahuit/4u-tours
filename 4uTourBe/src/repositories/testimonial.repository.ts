import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Testimonial } from '../models';

export class TestimonialRepository extends DefaultCrudRepository<Testimonial, typeof Testimonial.prototype.id> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(Testimonial, dataSource);
  }
}
