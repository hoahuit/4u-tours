"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderConsultationConfirmation = void 0;
const base_template_1 = require("./base.template");
function renderConsultationConfirmation(data) {
    const content = `
    <div style="text-align: center; margin-bottom: 20px;">
      <span class="badge badge-success">Đã Tiếp Nhận Yêu Cầu Tư Vấn</span>
      <h2 style="color: #0f172a; margin: 12px 0 6px 0; font-size: 20px;">Kính chào ${data.customerName}!</h2>
      <p style="color: #64748b; font-size: 14px; margin: 0;">4U Retreat đã nhận được thông tin đăng ký tư vấn trải nghiệm của quý khách.</p>
    </div>

    <div class="card-info">
      <div class="info-row">
        <span class="info-label">Khách hàng:</span>
        <span class="info-value">${data.customerName}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Số điện thoại:</span>
        <span class="info-value">${data.customerPhone}</span>
      </div>
      ${data.tourName ? `
      <div class="info-row">
        <span class="info-label">Tour / Dịch vụ quan tâm:</span>
        <span class="info-value" style="color: #047857; font-weight: 700;">${data.tourName}</span>
      </div>
      ` : ''}
      <div class="info-row">
        <span class="info-label">Khung giờ hẹn gọi:</span>
        <span class="info-value" style="color: #b45309; font-weight: 700;">${data.preferredCallTime || 'Sáng (8h - 12h)'}</span>
      </div>
    </div>

    ${data.note ? `
    <div style="background-color: #f1f5f9; padding: 12px 16px; border-radius: 8px; font-size: 13.5px; color: #475569; margin-bottom: 20px;">
      <strong>Nội dung câu hỏi / Ghi chú:</strong> ${data.note}
    </div>
    ` : ''}

    <div style="background-color: #ecfdf5; border-left: 4px solid #10b981; padding: 14px 18px; border-radius: 6px; font-size: 13.5px; color: #065f46; line-height: 1.6;">
      <strong>Cam kết:</strong> Tư vấn viên chuyên sâu của 4U Retreat sẽ gọi điện hỗ trợ giải đáp mọi thắc mắc của quý khách trong khung giờ <strong>${data.preferredCallTime || 'sớm nhất'}</strong>.
    </div>
  `;
    return (0, base_template_1.renderEmailBase)(content, `[4U Retreat] Xác nhận đăng ký tư vấn dịch vụ`);
}
exports.renderConsultationConfirmation = renderConsultationConfirmation;
//# sourceMappingURL=consultation.template.js.map