import { renderEmailBase } from './base.template';

export interface ShopOrderItemEmailData {
  productTitle: string;
  productSku?: string;
  price: number;
  quantity: number;
  subtotal: number;
}

export interface ShopOrderEmailData {
  orderCode?: string;
  customerName: string;
  customerPhone: string;
  customerEmail?: string;
  shippingAddress: string;
  paymentMethod?: string;
  orderNotes?: string;
  totalAmount: number;
  shippingFee?: number;
  items?: ShopOrderItemEmailData[];
}

export function renderShopOrderConfirmation(data: ShopOrderEmailData): string {
  const formattedTotal = (data.totalAmount || 0).toLocaleString('vi-VN') + ' VNĐ';
  const formattedShipping = (data.shippingFee || 0).toLocaleString('vi-VN') + ' VNĐ';

  const itemsHtml = (data.items || []).map(item => `
    <tr style="border-bottom: 1px solid #f1f5f9; font-size: 13.5px;">
      <td style="padding: 10px 8px; text-align: left; color: #1e293b;">
        <strong>${item.productTitle}</strong>
        ${item.productSku ? `<br><small style="color: #64748b;">SKU: ${item.productSku}</small>` : ''}
      </td>
      <td style="padding: 10px 8px; text-align: center; color: #475569;">${item.quantity}</td>
      <td style="padding: 10px 8px; text-align: right; color: #0f172a; font-weight: 600;">${(item.subtotal || (item.price * item.quantity)).toLocaleString('vi-VN')} đ</td>
    </tr>
  `).join('');

  const content = `
    <div style="text-align: center; margin-bottom: 20px;">
      <span class="badge badge-success">Đặt Hàng Thành Công</span>
      <h2 style="color: #0f172a; margin: 12px 0 6px 0; font-size: 20px;">Cảm ơn bạn đã mua sắm tại 4U Kollection!</h2>
      <p style="color: #64748b; font-size: 14px; margin: 0;">Đơn hàng của bạn đang được chuẩn bị để đóng gói và vận chuyển.</p>
    </div>

    <div class="card-info">
      <div class="info-row">
        <span class="info-label">Mã đơn hàng:</span>
        <span class="info-value" style="color: #047857; font-size: 15px;">#${data.orderCode || 'ORD-PENDING'}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Người nhận:</span>
        <span class="info-value">${data.customerName} (${data.customerPhone})</span>
      </div>
      <div class="info-row">
        <span class="info-label">Địa chỉ giao hàng:</span>
        <span class="info-value">${data.shippingAddress || 'Chưa cung cấp'}</span>
      </div>
      <div class="info-row">
        <span class="info-label">Hình thức thanh toán:</span>
        <span class="info-value">${data.paymentMethod || 'COD'}</span>
      </div>
    </div>

    <h3 style="font-size: 15px; color: #0f172a; margin: 20px 0 10px 0;">Chi tiết sản phẩm</h3>
    <table style="width: 100%; border-collapse: collapse; margin-bottom: 16px;">
      <thead>
        <tr style="background-color: #f8fafc; border-bottom: 2px solid #e2e8f0; font-size: 12px; color: #64748b; text-transform: uppercase;">
          <th style="padding: 8px; text-align: left;">Sản phẩm</th>
          <th style="padding: 8px; text-align: center;">SL</th>
          <th style="padding: 8px; text-align: right;">Thành tiền</th>
        </tr>
      </thead>
      <tbody>
        ${itemsHtml || '<tr><td colspan="3" style="text-align:center; padding: 12px;">Đang cập nhật danh sách</td></tr>'}
      </tbody>
    </table>

    <div class="card-info" style="margin-top: 10px;">
      <div class="info-row">
        <span class="info-label">Phí vận chuyển:</span>
        <span class="info-value">${data.shippingFee ? formattedShipping : 'Miễn phí'}</span>
      </div>
      <div class="info-row" style="margin-top: 6px; padding-top: 10px; border-top: 2px solid #cbd5e1;">
        <span class="info-label" style="font-weight: 700; color: #0f172a;">Tổng thanh toán:</span>
        <span class="info-value total-highlight">${formattedTotal}</span>
      </div>
    </div>

    ${data.orderNotes ? `
    <div style="background-color: #f1f5f9; padding: 12px 16px; border-radius: 8px; font-size: 13.5px; color: #475569; margin-bottom: 20px;">
      <strong>Ghi chú đơn hàng:</strong> ${data.orderNotes}
    </div>
    ` : ''}

    <div style="background-color: #ecfdf5; border-left: 4px solid #10b981; padding: 14px 18px; border-radius: 6px; font-size: 13.5px; color: #065f46; line-height: 1.6;">
      <strong>Thông tin giao nhận:</strong> Chúng tôi sẽ liên hệ trước khi giao hàng. Mọi thắc mắc về đơn hàng, quý khách vui lòng liên hệ hotline <strong>1900 888 4U</strong> và đọc mã <strong>#${data.orderCode}</strong>.
    </div>
  `;

  return renderEmailBase(content, `[4U Kollection] Xác nhận đơn hàng #${data.orderCode}`);
}
