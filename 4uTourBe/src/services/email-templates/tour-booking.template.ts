import { renderEmailBase } from './base.template';

export interface TourBookingEmailData {
  bookingCode?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  tourTitle: string;
  departureDate?: string;
  numberOfGuests?: number;
  totalAmount?: number;
  paymentMethod?: string;
  status?: string;
  notes?: string;
}

export function renderTourBookingConfirmation(data: TourBookingEmailData): string {
  const formattedPrice = (data.totalAmount || 0).toLocaleString('vi-VN') + ' VNĐ';

  const content = `
    <div style="text-align: center; margin-bottom: 20px;">
      <span class="badge badge-success">Xác Nhận Đặt Chỗ Thành Công</span>
      <h2 style="color: #0f172a; margin: 12px 0 6px 0; font-size: 20px;">Cảm ơn quý khách đã chọn 4U Retreat!</h2>
      <p style="color: #64748b; font-size: 14px; margin: 0;">Yêu cầu đặt tour của quý khách đã được tiếp nhận trên hệ thống.</p>
    </div>

    <div class="card-info">
      <div class="info-row">
        <span class="info-label">Mã đặt tour:</span>
        <span class="info-value" style="color: #047857; font-size: 15px;">#${data.bookingCode || 'BK-PENDING'}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Tên tour:</span>
        <span class="info-value">${data.tourTitle}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Khách hàng:</span>
        <span class="info-value">${data.customerName}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Số điện thoại:</span>
        <span class="info-value">${data.customerPhone}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Ngày khởi hành:</span>
        <span class="info-value">${data.departureDate || 'Theo thỏa thuận'}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Số lượng khách:</span>
        <span class="info-value">${data.numberOfGuests || 1} khách</span>
      </div>
      <div class="info-row">
        <span class="info-label">Phương thức thanh toán:</span>
        <span class="info-value">${data.paymentMethod || 'Chuyển khoản QR'}</span>
      </div>
      <div class="info-row" style="margin-top: 8px; padding-top: 12px; border-top: 2px solid #cbd5e1;">
        <span class="info-label" style="font-weight: 700; color: #0f172a;">Tổng thanh toán:</span>
        <span class="info-value total-highlight">${formattedPrice}</span>
      </div>
    </div>

    ${data.notes ? `
    <div style="background-color: #f1f5f9; padding: 12px 16px; border-radius: 8px; font-size: 13.5px; color: #475569; margin-bottom: 20px;">
      <strong>Ghi chú từ quý khách:</strong> ${data.notes}
    </div>
    ` : ''}

    <div style="background-color: #ecfdf5; border-left: 4px solid #10b981; padding: 14px 18px; border-radius: 6px; font-size: 13.5px; color: #065f46; line-height: 1.6;">
      <strong>Bước tiếp theo:</strong> Chuyên viên tư vấn của 4U Retreat sẽ chủ động liên hệ với quý khách trong vòng <strong>15 - 30 phút</strong> để xác nhận lịch trình, thông tin danh sách đoàn và gửi hướng dẫn chuẩn bị hành lý.
    </div>
  `;

  return renderEmailBase(content, `[4U Retreat] Xác nhận đặt tour: ${data.tourTitle} (#${data.bookingCode})`);
}
