import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'Blogs' }, postgresql: { table: 'Blogs' } } })
export class Blog extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true })
  slug: string;

  @property({ type: 'string', required: true })
  title: string;

  @property({ type: 'string' })
  subtitle?: string;

  @property({ type: 'string', required: true })
  category: string;

  @property({ type: 'string', required: true, mysql: { columnName: 'authorName' }, postgresql: { columnName: 'authorName' } })
  authorName: string;

  @property({ type: 'string', mysql: { columnName: 'authorRole' }, postgresql: { columnName: 'authorRole' } })
  authorRole?: string;

  @property({ type: 'string', mysql: { columnName: 'heroImage' }, postgresql: { columnName: 'heroImage' } })
  heroImage?: string;

  @property({ type: 'string', default: '5 min read', mysql: { columnName: 'readTime' }, postgresql: { columnName: 'readTime' } })
  readTime?: string;

  @property({ type: 'string', mysql: { columnName: 'publishedDate' }, postgresql: { columnName: 'publishedDate' } })
  publishedDate?: string;

  constructor(data?: Partial<Blog>) {
    super(data);
  }
}
