import { repository } from '@loopback/repository';
import { get, patch, requestBody } from '@loopback/rest';
import { About } from '../models';
import { AboutRepository } from '../repositories';

export class AboutController {
  constructor(@repository(AboutRepository) public aboutRepository: AboutRepository) {}

  @get('/about')
  async find(): Promise<About | null> {
    const list = await this.aboutRepository.find();
    return list[0] || null;
  }

  @patch('/about')
  async update(@requestBody() aboutData: Partial<About>): Promise<About> {
    const list = await this.aboutRepository.find();
    if (list[0] && list[0].id) {
      await this.aboutRepository.updateById(list[0].id, aboutData);
      return this.aboutRepository.findById(list[0].id);
    } else {
      return this.aboutRepository.create({
        companyName: aboutData.companyName || '4U Tours & Retreats International',
        tagline: aboutData.tagline || 'Kiến Tạo Những Hành Trình Phục Hồi Thân Tâm',
        story: aboutData.story || '',
        vision: aboutData.vision || '',
        mission: aboutData.mission || '',
      });
    }
  }
}
