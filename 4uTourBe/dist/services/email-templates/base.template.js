"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.renderEmailBase = void 0;
/**
 * Base HTML Email Layout with 4U Retreat Branding
 */
function renderEmailBase(contentHtml, title = '4U Retreat & Travel') {
    return `
<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
    body {
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;
      background-color: #f4f6f8;
      color: #1e293b;
      -webkit-font-smoothing: antialiased;
    }
    .wrapper {
      width: 100%;
      background-color: #f4f6f8;
      padding: 30px 15px;
      box-sizing: border-box;
    }
    .container {
      max-width: 600px;
      margin: 0 auto;
      background-color: #ffffff;
      border-radius: 12px;
      overflow: hidden;
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);
      border: 1px solid #e2e8f0;
    }
    .header {
      background: linear-gradient(135deg, #0d3b2e 0%, #1b5e47 100%);
      padding: 28px 24px;
      text-align: center;
      color: #ffffff;
    }
    .logo-text {
      font-size: 24px;
      font-weight: 800;
      letter-spacing: 2px;
      text-transform: uppercase;
      margin: 0;
      color: #e2fbe8;
    }
    .tagline {
      font-size: 13px;
      margin-top: 6px;
      color: #94d8b6;
      font-weight: 500;
      letter-spacing: 0.5px;
    }
    .body-content {
      padding: 32px 28px;
    }
    .badge {
      display: inline-block;
      padding: 6px 14px;
      border-radius: 20px;
      font-size: 12px;
      font-weight: 700;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
    .badge-success {
      background-color: #ecfdf5;
      color: #047857;
      border: 1px solid #a7f3d0;
    }
    .badge-warning {
      background-color: #fffbeb;
      color: #b45309;
      border: 1px solid #fde68a;
    }
    .card-info {
      background-color: #f8fafc;
      border: 1px solid #e2e8f0;
      border-radius: 10px;
      padding: 18px 20px;
      margin: 20px 0;
    }
    .info-row {
      display: flex;
      justify-content: space-between;
      padding: 8px 0;
      border-bottom: 1px dashed #e2e8f0;
      font-size: 14px;
    }
    .info-row:last-child {
      border-bottom: none;
    }
    .info-label {
      color: #64748b;
      font-weight: 500;
    }
    .info-value {
      color: #0f172a;
      font-weight: 700;
      text-align: right;
    }
    .total-highlight {
      font-size: 18px;
      color: #047857;
      font-weight: 800;
    }
    .cta-btn {
      display: inline-block;
      background: linear-gradient(135deg, #0d3b2e 0%, #1b5e47 100%);
      color: #ffffff !important;
      text-decoration: none;
      padding: 12px 28px;
      border-radius: 8px;
      font-weight: 700;
      font-size: 14px;
      margin: 20px 0 10px 0;
      text-align: center;
    }
    .footer {
      background-color: #f8fafc;
      padding: 24px;
      text-align: center;
      border-top: 1px solid #e2e8f0;
      font-size: 12px;
      color: #64748b;
      line-height: 1.6;
    }
    .footer a {
      color: #1b5e47;
      text-decoration: none;
      font-weight: 600;
    }
  </style>
</head>
<body>
  <div class="wrapper">
    <div class="container">
      <div class="header">
        <h1 class="logo-text">4U RETREAT & TRAVEL</h1>
        <div class="tagline">Hành Trình Chữa Lành & Trải Nghiệm Thượng Lưu</div>
      </div>
      <div class="body-content">
        ${contentHtml}
      </div>
      <div class="footer">
        <p><strong>CÔNG TY TNHH DU LỊCH & TRẢI NGHIỆM 4U RETREAT</strong></p>
        <p>Hotline hỗ trợ: <strong>1900 888 4U / 0909 123 456</strong> | Email: <strong>support@4uretreat.com</strong></p>
        <p>Địa chỉ: Tòa nhà 4U Center, Quận 1, TP. Hồ Chí Minh</p>
        <p>© ${new Date().getFullYear()} 4U Retreat. Bản quyền thuộc về 4U Retreat & Kollection.</p>
      </div>
    </div>
  </div>
</body>
</html>
  `.trim();
}
exports.renderEmailBase = renderEmailBase;
//# sourceMappingURL=base.template.js.map