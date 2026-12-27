import { renderEmailBase } from './base.template';

export interface AdminLeadAlertData {
  type: 'TOUR_BOOKING' | 'CUSTOM_TOUR' | 'SHOP_ORDER' | 'CONSULTATION';
  title: string;
  referenceCode?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  details: { label: string; value: string }[];
  notes?: string;
}

export function renderAdminLeadAlert(data: AdminLeadAlertData): string {
  const typeMap: Record<string, { label: string; badgeClass: string }> = {
    TOUR_BOOKING: { label: 'ĐẶT TOUR MỚI', badgeClass: 'badge-success' },
    CUSTOM_TOUR: { label: 'YÊU CẦU TOUR MAY ĐO', badgeClass: 'badge-warning' },
    SHOP_ORDER: { label: 'ĐƠN HÀNG SHOP MỚI', badgeClass: 'badge-success' },
    CONSULTATION: { label: 'YÊU CẦU TƯ VẤN MỚI', badgeClass: 'badge-warning' },
  };

  const meta = typeMap[data.type] || { label: 'LEAD MỚI', badgeClass: 'badge-warning' };

  const detailsRows = data.details.map(row => `
    <div class="info-row">
      <span class="info-label">${row.label}:</span>
      <span class="info-value">${row.value}</span>
    </div>
  `).join('');

  const content = `
    <div style="text-align: center; margin-bottom: 20px;">
      <span class="badge ${meta.badgeClass}">🚨 ${meta.label}</span>
      <h2 style="color: #0f172a; margin: 12px 0 6px 0; font-size: 20px;">${data.title}</h2>
      <p style="color: #64748b; font-size: 14px; margin: 0;">Hệ thống vừa tiếp nhận dữ liệu mới từ website.</p>
    </div>

    <div class="card-info">
      ${data.referenceCode ? `
      <div class="info-row">
        <span class="info-label">Mã giao dịch:</span>
        <span class="info-value" style="color: #047857; font-size: 15px;">#${data.referenceCode}</span>
      </div>
      ` : ''}
      <div class="info-row">
        <span class="info-label">Tên khách hàng:</span>
        <span class="info-value" style="color: #0f172a; font-size: 15px;">${data.customerName}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Số điện thoại:</span>
        <span class="info-value"><a href="tel:${data.customerPhone}" style="color: #047857; text-decoration: none; font-weight: 700;">${data.customerPhone}</a></span>
      </div>
      <div class="info-row">
        <span class="info-label">Email khách:</span>
        <span class="info-value">${data.customerEmail || 'Chưa cung cấp'}</span>
      </div>
      ${detailsRows}
    </div>

    ${data.notes ? `
    <div style="background-color: #fef3c7; border: 1px solid #fde68a; padding: 12px 16px; border-radius: 8px; font-size: 13.5px; color: #92400e; margin-bottom: 20px;">
      <strong>Ghi chú / Yêu cầu từ khách:</strong> ${data.notes}
    </div>
    ` : ''}

    <div style="background-color: #f1f5f9; padding: 14px 18px; border-radius: 6px; font-size: 13px; color: #334155; line-height: 1.5; text-align: center;">
      ⚡ Vui lòng kiểm tra trên <strong>Hệ thống Quản Trị (Admin Dashboard)</strong> và liên hệ khách hàng sớm nhất có thể.
    </div>
  `;

  return renderEmailBase(content, `[ADMIN ALERT] ${meta.label} - ${data.customerName} (${data.customerPhone})`);
}
