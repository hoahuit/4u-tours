import { inject } from '@loopback/core';
import { DefaultCrudRepository } from '@loopback/repository';
import { DbDataSource } from '../datasources';
import { Setting } from '../models';

export class SettingRepository extends DefaultCrudRepository<Setting, typeof Setting.prototype.id> {
  constructor(@inject('datasources.db') dataSource: DbDataSource) {
    super(Setting, dataSource);
  }
}
