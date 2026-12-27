import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    strict: false,
    mysql: { table: 'TourCategoryMappings' }, postgresql: { table: 'TourCategoryMappings' },
  },
})
export class TourCategoryMapping extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({ type: 'number', required: true, mysql: { columnName: 'tourId' }, postgresql: { columnName: 'tourId' } })
  tourId: number;

  @property({ type: 'string', required: true, mysql: { columnName: 'categorySlug' }, postgresql: { columnName: 'categorySlug' } })
  categorySlug: string;

  constructor(data?: Partial<TourCategoryMapping>) {
    super(data);
  }
}

export type TourCategoryMappingWithRelations = TourCategoryMapping;
