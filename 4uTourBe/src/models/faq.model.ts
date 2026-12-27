import { Entity, model, property } from '@loopback/repository';

@model({ settings: { mysql: { table: 'Faqs' }, postgresql: { table: 'Faqs' } } })
export class Faq extends Entity {
  @property({ type: 'number', id: true, generated: true })
  id?: number;

  @property({ type: 'string', required: true })
  category: string;

  @property({ type: 'string', required: true })
  question: string;

  @property({ type: 'string', required: true })
  answer: string;

  constructor(data?: Partial<Faq>) {
    super(data);
  }
}
