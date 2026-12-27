import { get } from '@loopback/rest';

export class PingController {
  @get('/ping')
  ping(): object {
    return {
      status: 'online',
      service: '4U Retreat Backend API Service',
      framework: 'LoopBack 4 (LB4)',
      database: 'PostgreSQL',
      timestamp: new Date().toISOString(),
    };
  }
}
