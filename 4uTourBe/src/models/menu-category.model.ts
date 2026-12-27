import { Entity, model, property } from '@loopback/repository';

@model({
  settings: {
    mysql: { table: 'MenuCategories' }, postgresql: { table: 'MenuCategories' },
  },
})
export class MenuCategory extends Entity {
  @property({
    type: 'number',
    id: true,
    generated: true,
  })
  id?: number;

  @property({
    type: 'string',
    required: true,
  })
  name: string;

  @property({
    type: 'string',
    required: true,
  })
  slug: string;

  @property({
    type: 'string',
    default: null,
    mysql: { columnName: 'parentSlug' }, postgresql: { columnName: 'parentSlug' },
  })
  parentSlug?: string | null;

  @property({
    type: 'string',
    default: 'mega_menu',
    mysql: { columnName: 'menuType' }, postgresql: { columnName: 'menuType' },
  })
  menuType?: string; // 'fixed_top' | 'mega_menu'

  @property({
    type: 'number',
    default: 0,
    mysql: { columnName: 'orderIndex' }, postgresql: { columnName: 'orderIndex' },
  })
  orderIndex?: number;

  @property({
    type: 'string',
  })
  icon?: string;

  @property({
    type: 'string',
  })
  color?: string;

  @property({
    type: 'string',
    mysql: { columnName: 'iconColor' }, postgresql: { columnName: 'iconColor' },
  })
  iconColor?: string;

  @property({
    type: 'string',
  })
  description?: string;

  @property({
    type: 'any',
    mysql: { columnName: 'subItems' }, postgresql: { columnName: 'subItems' },
  })
  subItems?: any;

  constructor(data?: Partial<MenuCategory>) {
    super(data);
  }
}

export type MenuCategoryWithRelations = MenuCategory;
