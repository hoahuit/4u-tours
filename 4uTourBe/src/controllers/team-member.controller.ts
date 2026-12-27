import { repository, Filter } from '@loopback/repository';
import { post, param, get, patch, del, requestBody } from '@loopback/rest';
import { TeamMember } from '../models';
import { TeamMemberRepository } from '../repositories';

export class TeamMemberController {
  constructor(@repository(TeamMemberRepository) public teamMemberRepository: TeamMemberRepository) { }

  @post('/team-members')
  async create(@requestBody() teamMember: Omit<TeamMember, 'id'>): Promise<TeamMember> {
    return this.teamMemberRepository.create(teamMember);
  }

  @get('/team-members')
  async find(@param.filter(TeamMember) filter?: Filter<TeamMember>): Promise<TeamMember[]> {
    return this.teamMemberRepository.find(filter);
  }

  @get('/team-members/{id}')
  async findById(@param.path.number('id') id: number): Promise<TeamMember> {
    return this.teamMemberRepository.findById(id);
  }

  @patch('/team-members/{id}')
  async updateById(@param.path.number('id') id: number, @requestBody() teamMember: Partial<TeamMember>): Promise<void> {
    await this.teamMemberRepository.updateById(id, teamMember);
  }

  @del('/team-members/{id}')
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.teamMemberRepository.deleteById(num);
    }
  }
}

