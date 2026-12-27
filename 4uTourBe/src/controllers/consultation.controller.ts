import { repository, Filter } from '@loopback/repository';
import { post, param, get, getModelSchemaRef, patch, del, requestBody, response } from '@loopback/rest';
import { Consultation } from '../models';
import { ConsultationRepository } from '../repositories';
import { emailService } from '../services';

export class ConsultationController {
  constructor(
    @repository(ConsultationRepository)
    public consultationRepository: ConsultationRepository,
  ) {}

  @post('/consultations')
  @response(200, {
    description: 'Consultation instance created',
    content: { 'application/json': { schema: { type: 'object' } } },
  })
  async create(
    @requestBody({
      content: {
        'application/json': {
          schema: { type: 'object', additionalProperties: true },
        },
      },
    })
    consultation: any,
  ): Promise<Consultation> {
    const payload: any = { ...consultation };
    if (payload.id) delete payload.id;

    payload.customerName = (payload.customerName || payload.name || 'Khách hàng 4U').toString().trim();
    payload.customerPhone = (payload.customerPhone || payload.phone || 'Chưa cung cấp').toString().trim();
    payload.preferredCallTime = payload.preferredCallTime || 'Bất kỳ lúc nào';
    payload.status = payload.status || 'Chưa tư vấn';

    const createdConsultation = await this.consultationRepository.create(payload);

    const targetCustomerEmail = (createdConsultation.customerEmail || payload.customerEmail || payload.email || '').toString().trim();
    console.log(`[ConsultationController] Dispatching consultation email to customer: "${targetCustomerEmail}"`);

    // Gửi email xác nhận đăng ký tư vấn cho khách & báo lead cho Admin
    emailService.sendConsultationNotification({
      customerName: createdConsultation.customerName || payload.customerName,
      customerPhone: createdConsultation.customerPhone || payload.customerPhone,
      customerEmail: targetCustomerEmail,
      preferredCallTime: createdConsultation.preferredCallTime || payload.preferredCallTime,
      tourName: createdConsultation.tourName || payload.tourName,
      note: createdConsultation.note || payload.note,
    }).catch(err => {
      console.error('[ConsultationController] Email dispatch error:', err?.message || err);
    });

    return createdConsultation;
  }


  @get('/consultations')
  @response(200, {
    description: 'Array of Consultations',
    content: {
      'application/json': {
        schema: { type: 'array', items: getModelSchemaRef(Consultation) },
      },
    },
  })
  async find(
    @param.filter(Consultation) filter?: Filter<Consultation>,
  ): Promise<Consultation[]> {
    return this.consultationRepository.find(filter);
  }

  @get('/consultations/{id}')
  @response(200, {
    description: 'Consultation instance',
    content: { 'application/json': { schema: getModelSchemaRef(Consultation) } },
  })
  async findById(@param.path.number('id') id: number): Promise<Consultation> {
    return this.consultationRepository.findById(id);
  }

  @patch('/consultations/{id}')
  @response(204, { description: 'Consultation PATCH success' })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody() consultation: Partial<Consultation>,
  ): Promise<void> {
    await this.consultationRepository.updateById(id, consultation);
  }

  @del('/consultations/{id}')
  @response(204, { description: 'Consultation DELETE success' })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.consultationRepository.deleteById(num);
    }
  }
}
