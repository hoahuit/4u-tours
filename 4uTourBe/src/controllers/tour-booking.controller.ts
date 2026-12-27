import { repository, Filter } from '@loopback/repository';
import { post, param, get, getModelSchemaRef, patch, del, requestBody, response } from '@loopback/rest';
import { TourBooking } from '../models';
import { TourBookingRepository } from '../repositories';
import { emailService } from '../services';

export class TourBookingController {
  constructor(
    @repository(TourBookingRepository)
    public tourBookingRepository: TourBookingRepository,
  ) {}

  @post('/tour-bookings')
  @response(200, {
    description: 'TourBooking instance created',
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
    tourBooking: any,
  ): Promise<TourBooking> {
    const payload: any = { ...tourBooking };
    if (payload.id) delete payload.id;

    if (!payload.bookingCode) {
      payload.bookingCode = `BK-${Date.now().toString().slice(-6)}`;
    }

    payload.customerName = (payload.customerName || 'Khách hàng 4U').toString().trim();
    payload.customerPhone = (payload.customerPhone || 'Chưa cung cấp').toString().trim();
    payload.tourTitle = (payload.tourTitle || 'Retreat Tour').toString().trim();
    payload.status = payload.status || 'Chờ xác nhận';
    if (!payload.createdAt) {
      payload.createdAt = new Date().toISOString();
    }

    if (Array.isArray(payload.addonItems)) {
      payload.addonItemsJson = JSON.stringify(payload.addonItems);
      delete payload.addonItems;
    }

    const createdBooking = await this.tourBookingRepository.create(payload);

    const targetCustomerEmail = (createdBooking.customerEmail || payload.customerEmail || payload.email || '').toString().trim();
    console.log(`[TourBookingController] Dispatching booking email to customer: "${targetCustomerEmail}"`);

    // Gửi email xác nhận cho khách và cảnh báo lead mới cho Admin (Bất đồng bộ)
    emailService.sendTourBookingNotification({
      bookingCode: createdBooking.bookingCode || payload.bookingCode,
      customerName: createdBooking.customerName || payload.customerName,
      customerPhone: createdBooking.customerPhone || payload.customerPhone,
      customerEmail: targetCustomerEmail,
      tourTitle: createdBooking.tourTitle || payload.tourTitle,
      departureDate: createdBooking.departureDate || payload.departureDate,
      numberOfGuests: createdBooking.numberOfGuests || payload.numberOfGuests,
      totalAmount: createdBooking.totalAmount || payload.totalAmount,
      paymentMethod: createdBooking.paymentMethod || payload.paymentMethod,
      status: createdBooking.status || payload.status,
      notes: createdBooking.notes || payload.notes,
    }).catch(err => {
      console.error('[TourBookingController] Email dispatch error:', err?.message || err);
    });

    return createdBooking;
  }


  @get('/tour-bookings')
  @response(200, {
    description: 'Array of TourBookings',
    content: {
      'application/json': {
        schema: { type: 'array', items: getModelSchemaRef(TourBooking) },
      },
    },
  })
  async find(
    @param.filter(TourBooking) filter?: Filter<TourBooking>,
  ): Promise<TourBooking[]> {
    return this.tourBookingRepository.find(filter);
  }

  @get('/tour-bookings/{id}')
  @response(200, {
    description: 'TourBooking instance',
    content: { 'application/json': { schema: getModelSchemaRef(TourBooking) } },
  })
  async findById(@param.path.number('id') id: number): Promise<TourBooking> {
    return this.tourBookingRepository.findById(id);
  }

  @patch('/tour-bookings/{id}')
  @response(204, { description: 'TourBooking PATCH success' })
  async updateById(
    @param.path.number('id') id: number,
    @requestBody() tourBooking: Partial<TourBooking>,
  ): Promise<void> {
    const payload: any = { ...tourBooking };
    if (Array.isArray(payload.addonItems)) {
      payload.addonItemsJson = JSON.stringify(payload.addonItems);
      delete payload.addonItems;
    }
    await this.tourBookingRepository.updateById(id, payload);
  }

  @del('/tour-bookings/{id}')
  @response(204, { description: 'TourBooking DELETE success' })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.tourBookingRepository.deleteById(num);
    }
  }
}
