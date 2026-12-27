import { repository, Filter } from '@loopback/repository';
import { post, param, get, getModelSchemaRef, patch, del, requestBody, response } from '@loopback/rest';
import { CustomTourRequest } from '../models';
import { CustomTourRequestRepository } from '../repositories';
import { emailService } from '../services';

export class CustomTourRequestController {
  constructor(
    @repository(CustomTourRequestRepository)
    public customTourRequestRepo: CustomTourRequestRepository,
  ) {}

  @post('/custom-tour-requests')
  @response(200, {
    description: 'CustomTourRequest instance created',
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
    data: any,
  ): Promise<CustomTourRequest> {
    const payload: any = { ...data };
    if (payload.id) delete payload.id;

    payload.requestCode = payload.requestCode || `CTR-${Date.now().toString().slice(-6)}`;
    payload.customerName = (payload.customerName || payload.name || 'Khách hàng may đo').toString().trim();
    payload.customerPhone = (payload.customerPhone || payload.phone || 'Chưa cung cấp').toString().trim();
    payload.preferredCallTime = payload.preferredCallTime || 'Sáng (8h - 12h)';
    payload.status = payload.status || 'Chưa tư vấn';
    payload.durationDays = Number(payload.durationDays) || 3;

    // Intelligent guest count parsing
    let parsedGuests = Number(payload.numberOfGuests);
    const guestLabel = payload.guestCount ? String(payload.guestCount).trim() : '';
    if (isNaN(parsedGuests) || parsedGuests <= 0) {
      const guestStr = guestLabel || String(payload.numberOfGuests || '');
      if (guestStr.includes('1 người') || guestStr.includes('Cá nhân') || guestStr.includes('Solo')) parsedGuests = 1;
      else if (guestStr.includes('2 người') || guestStr.includes('Cặp đôi')) parsedGuests = 2;
      else if (guestStr.includes('3') || guestStr.includes('Gia đình')) parsedGuests = 4;
      else if (guestStr.includes('6') || guestStr.includes('Nhóm bạn')) parsedGuests = 8;
      else if (guestStr.includes('10') || guestStr.includes('Doanh nghiệp') || guestStr.includes('Đoàn thể')) parsedGuests = 15;
      else parsedGuests = 2;
    }
    payload.numberOfGuests = parsedGuests;

    // Preserve group scale label in specialRequests if provided
    if (guestLabel) {
      const existingReq = payload.specialRequests ? String(payload.specialRequests).trim() : '';
      if (!existingReq.includes('[Quy mô đoàn:')) {
        payload.specialRequests = existingReq
          ? `[Quy mô đoàn: ${guestLabel}]\n${existingReq}`
          : `[Quy mô đoàn: ${guestLabel}]`;
      }
      delete payload.guestCount;
    }

    payload.budgetPerPerson = payload.budgetPerPerson ? Number(payload.budgetPerPerson) : undefined;

    const createdRequest = await this.customTourRequestRepo.create(payload);

    const targetCustomerEmail = (createdRequest.customerEmail || payload.customerEmail || payload.email || '').toString().trim();
    console.log(`[CustomTourRequestController] Dispatching custom tour email to customer: "${targetCustomerEmail}"`);

    // Gửi email xác nhận tiếp nhận cho khách & báo lead cho Admin
    emailService.sendCustomTourNotification({
      requestCode: createdRequest.requestCode || payload.requestCode,
      customerName: createdRequest.customerName || payload.customerName,
      customerPhone: createdRequest.customerPhone || payload.customerPhone,
      customerEmail: targetCustomerEmail,
      destination: createdRequest.destination || payload.destination,
      durationDays: createdRequest.durationDays || payload.durationDays,
      numberOfGuests: createdRequest.numberOfGuests || payload.numberOfGuests,
      budgetPerPerson: createdRequest.budgetPerPerson || payload.budgetPerPerson,
      travelStyle: createdRequest.travelStyle || payload.travelStyle,
      departureMonth: createdRequest.departureMonth || payload.departureMonth,
      preferredCallTime: createdRequest.preferredCallTime || payload.preferredCallTime,
      specialRequests: createdRequest.specialRequests || payload.specialRequests,
    }).catch(err => {
      console.error('[CustomTourRequestController] Email dispatch error:', err?.message || err);
    });

    return createdRequest;
  }


  @get('/custom-tour-requests')
  @response(200, {
    description: 'Array of CustomTourRequests',
    content: {
      'application/json': {
        schema: { type: 'array', items: getModelSchemaRef(CustomTourRequest) },
      },
    },
  })
  async find(
    @param.filter(CustomTourRequest) filter?: Filter<CustomTourRequest>,
  ): Promise<CustomTourRequest[]> {
    return this.customTourRequestRepo.find(filter);
  }

  @get('/custom-tour-requests/{id}')
  @response(200, {
    description: 'CustomTourRequest instance',
    content: { 'application/json': { schema: getModelSchemaRef(CustomTourRequest) } },
  })
  async findById(@param.path.number('id') id: number): Promise<CustomTourRequest> {
    return this.customTourRequestRepo.findById(id);
  }

  @patch('/custom-tour-requests/{id}')
  @response(204, { description: 'CustomTourRequest PATCH success' })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody() data: Partial<CustomTourRequest>,
  ): Promise<void> {
    await this.customTourRequestRepo.updateById(id, data);
  }

  @del('/custom-tour-requests/{id}')
  @response(204, { description: 'CustomTourRequest DELETE success' })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.customTourRequestRepo.deleteById(num);
    }
  }
}
