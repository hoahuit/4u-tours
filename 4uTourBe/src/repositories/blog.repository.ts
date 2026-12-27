import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Blog } from '../models';

export class BlogRepository extends DefaultCrudRepository<Blog, typeof Blog.prototype.id> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(Blog, dataSource);
  }
}
