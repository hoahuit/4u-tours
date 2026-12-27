import { repository } from '@loopback/repository';
import { get, patch, requestBody } from '@loopback/rest';
import { Setting } from '../models';
import { SettingRepository } from '../repositories';

export class SettingController {
  constructor(@repository(SettingRepository) public settingRepository: SettingRepository) {}

  @get('/settings')
  async find(): Promise<Setting | null> {
    const list = await this.settingRepository.find();
    return list[0] || null;
  }

  @patch('/settings')
  async update(@requestBody() settingData: Partial<Setting>): Promise<Setting> {
    const list = await this.settingRepository.find();
    if (list[0] && list[0].id) {
      await this.settingRepository.updateById(list[0].id, settingData);
      return this.settingRepository.findById(list[0].id);
    } else {
      return this.settingRepository.create(settingData);
    }
  }
}
