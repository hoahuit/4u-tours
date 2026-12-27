import { repository, Filter, Where } from '@loopback/repository';
import { post, param, get, getModelSchemaRef, patch, del, requestBody, response } from '@loopback/rest';
import { Booking } from '../models';
import { BookingRepository } from '../repositories';
import { emailService } from '../services';

export class BookingController {
  constructor(
    @repository(BookingRepository)
    public bookingRepository: BookingRepository,
  ) {}

  @post('/bookings')
  @response(200, { description: 'Booking instance created', content: { 'application/json': { schema: getModelSchemaRef(Booking) } } })
  async create(@requestBody({ content: { 'application/json': { schema: getModelSchemaRef(Booking, { exclude: ['id'] }) } } }) booking: Omit<Booking, 'id'>): Promise<Booking> {
    const payload: any = { ...booking };
    if (!payload.bookingCode) {
      payload.bookingCode = `BK-${Date.now().toString().slice(-6)}`;
    }
    const created = await this.bookingRepository.create(payload);

    const targetCustomerEmail = (created.customerEmail || payload.customerEmail || payload.email || '').toString().trim();
    console.log(`[BookingController] Dispatching booking email to customer: "${targetCustomerEmail}"`);

    emailService.sendTourBookingNotification({
      bookingCode: created.bookingCode || payload.bookingCode,
      customerName: created.customerName || payload.customerName,
      customerPhone: created.customerPhone || payload.customerPhone,
      customerEmail: targetCustomerEmail,
      tourTitle: created.tourName || payload.tourName || 'Retreat Tour',
      departureDate: created.travelDate || payload.travelDate,
      numberOfGuests: created.guestsCount || payload.guestsCount,
      totalAmount: created.amount || payload.amount,
      status: created.status || payload.status,
    }).catch(err => {
      console.error('[BookingController] Email dispatch error:', err?.message || err);
    });

    return created;
  }


  @get('/bookings')
  @response(200, { description: 'Array of Bookings', content: { 'application/json': { schema: { type: 'array', items: getModelSchemaRef(Booking) } } } })
  async find(@param.filter(Booking) filter?: Filter<Booking>): Promise<Booking[]> {
    return this.bookingRepository.find(filter);
  }

  @get('/bookings/{id}')
  @response(200, { description: 'Booking instance', content: { 'application/json': { schema: getModelSchemaRef(Booking) } } })
  async findById(@param.path.number('id') id: number): Promise<Booking> {
    return this.bookingRepository.findById(id);
  }

  @patch('/bookings/{id}')
  @response(204, { description: 'Booking PATCH success' })
  async updateById(@param.path.number('id') id: number, @requestBody() booking: Partial<Booking>): Promise<void> {
    await this.bookingRepository.updateById(id, booking);
  }

  @del('/bookings/{id}')
  @response(204, { description: 'Booking DELETE success' })
  async deleteById(@param.path.string('id') id: string): Promise<void> {
    const num = Number(id);
    if (!isNaN(num) && num > 0) {
      await this.bookingRepository.deleteById(num);
    }
  }
}

