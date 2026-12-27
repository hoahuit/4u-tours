import { renderEmailBase } from './base.template';

export interface CustomTourEmailData {
  requestCode?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  destination?: string;
  durationDays?: number;
  numberOfGuests?: number;
  budgetPerPerson?: number;
  travelStyle?: string;
  departureMonth?: string;
  preferredCallTime?: string;
  specialRequests?: string;
}

export function renderCustomTourConfirmation(data: CustomTourEmailData): string {
  const formattedBudget = data.budgetPerPerson
    ? data.budgetPerPerson.toLocaleString('vi-VN') + ' VNĐ / khách'
    : 'Theo tư vấn';

  const content = `
    <div style="text-align: center; margin-bottom: 20px;">
      <span class="badge badge-success">Tiếp Nhận Tour May Đo Riêng</span>
      <h2 style="color: #0f172a; margin: 12px 0 6px 0; font-size: 20px;">Kính chào quý khách ${data.customerName}!</h2>
      <p style="color: #64748b; font-size: 14px; margin: 0;">4U Retreat đã nhận được yêu cầu thiết kế hành trình nghỉ dưỡng riêng biệt của quý khách.</p>
    </div>

    <div class="card-info">
      <div class="info-row">
        <span class="info-label">Mã yêu cầu:</span>
        <span class="info-value" style="color: #047857; font-size: 15px;">#${data.requestCode || 'CTR-PENDING'}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Điểm đến mong muốn:</span>
        <span class="info-value">${data.destination || 'Tùy chọn'}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Thời lượng:</span>
        <span class="info-value">${data.durationDays || 3} ngày</span>
      </div>
      <div class="info-row">
        <span class="info-label">Số lượng thành viên:</span>
        <span class="info-value">${
          data.numberOfGuests === 1 ? '1 người (Cá nhân / Solo)' :
          data.numberOfGuests === 2 ? '2 người (Cặp đôi)' :
          data.numberOfGuests === 4 ? '3 - 5 người (Gia đình)' :
          data.numberOfGuests === 8 ? '6 - 10 người (Nhóm bạn)' :
          (data.numberOfGuests && Number(data.numberOfGuests) >= 10) ? `${data.numberOfGuests} người (Doanh nghiệp / Đoàn thể)` :
          `${data.numberOfGuests || 2} người`
        }</span>
      </div>
      <div class="info-row">
        <span class="info-label">Phong cách trải nghiệm:</span>
        <span class="info-value">${data.travelStyle || 'Retreat & Chữa lành'}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Thời gian dự kiến:</span>
        <span class="info-value">${data.departureMonth || 'Sớm nhất'}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Ngân sách dự kiến:</span>
        <span class="info-value" style="color: #0d3b2e; font-weight: 700;">${formattedBudget}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Khung giờ hẹn tư vấn:</span>
        <span class="info-value" style="color: #b45309;">${data.preferredCallTime || 'Sáng (8h - 12h)'}</span>
      </div>
    </div>

    ${data.specialRequests ? `
    <div style="background-color: #f1f5f9; padding: 12px 16px; border-radius: 8px; font-size: 13.5px; color: #475569; margin-bottom: 20px;">
      <strong>Yêu cầu đặc biệt:</strong> ${data.specialRequests}
    </div>
    ` : ''}

    <div style="background-color: #ecfdf5; border-left: 4px solid #10b981; padding: 14px 18px; border-radius: 6px; font-size: 13.5px; color: #065f46; line-height: 1.6;">
      <strong>Cam kết phục vụ:</strong> Chuyên gia thiết kế tour độc bản của chúng tôi sẽ nghiên cứu kỹ yêu cầu và gọi điện trao đổi chi tiết trong khung giờ <strong>${data.preferredCallTime || 'sớm nhất'}</strong> để gửi bản phác thảo lịch trình hoàn hảo nhất cho quý khách.
    </div>
  `;

  return renderEmailBase(content, `[4U Retreat] Đã tiếp nhận yêu cầu may đo tour (#${data.requestCode})`);
}
