"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.emailService = exports.EmailService = void 0;
const nodemailer_1 = __importDefault(require("nodemailer"));
const email_templates_1 = require("./email-templates");
class EmailService {
    constructor() {
        this.transporter = null;
        this.isConfigured = false;
        const host = process.env.SMTP_HOST || 'smtp.gmail.com';
        const port = Number(process.env.SMTP_PORT) || 587;
        const secure = process.env.SMTP_SECURE === 'true' || port === 465;
        const rawUser = process.env.SMTP_USER || '';
        const rawPass = process.env.SMTP_PASS || '';
        const user = rawUser.trim();
        const pass = rawPass.replace(/\s+/g, ''); // Bỏ mọi khoảng trắng trong Google App Password
        this.fromAddress = process.env.SMTP_FROM || (user ? `"4U Retreat" <${user}>` : '"4U Retreat" <noreply@4uretreat.com>');
        this.adminEmail = process.env.ADMIN_NOTIFICATION_EMAIL || process.env.ADMIN_EMAIL || user;
        if (user && pass && pass !== 'your-app-password' && user !== 'your-email@gmail.com') {
            try {
                this.transporter = nodemailer_1.default.createTransport({
                    host,
                    port,
                    secure,
                    auth: {
                        user,
                        pass,
                    },
                });
                this.isConfigured = true;
                console.log(`[EmailService] SMTP configured with host=${host}, port=${port}, user=${user}`);
            }
            catch (err) {
                console.error('[EmailService] Failed to initialize nodemailer transporter:', err?.message || err);
                this.isConfigured = false;
            }
        }
        else {
            console.log('[EmailService] SMTP credentials not provided or still placeholder. Emails will be logged to console in mock mode.');
        }
    }
    /**
     * Core send mail function (Safe, Non-blocking wrapper)
     */
    async sendMail(options) {
        if (!options.to || !options.to.includes('@')) {
            console.warn(`[EmailService] Invalid or missing recipient email: "${options.to}". Skipped.`);
            return false;
        }
        if (!this.isConfigured || !this.transporter) {
            console.log(`[EmailService - MOCK MODE] Gửi mail tới: ${options.to} | Tiêu đề: "${options.subject}"`);
            return true;
        }
        try {
            const info = await this.transporter.sendMail({
                from: this.fromAddress,
                to: options.to,
                subject: options.subject,
                html: options.html,
                text: options.text || options.subject,
            });
            console.log(`[EmailService] Mail sent successfully to ${options.to} (MessageId: ${info.messageId})`);
            return true;
        }
        catch (err) {
            console.error(`[EmailService] Failed to send email to ${options.to}:`, err?.message || err);
            return false;
        }
    }
    /**
     * 1. Tour Booking: Send confirmation to Customer & Alert to Admin
     */
    async sendTourBookingNotification(data) {
        try {
            // Send to Customer if email provided
            if (data.customerEmail && data.customerEmail.includes('@')) {
                const html = (0, email_templates_1.renderTourBookingConfirmation)(data);
                await this.sendMail({
                    to: data.customerEmail,
                    subject: `[4U Retreat] Xác nhận đặt tour: ${data.tourTitle} (#${data.bookingCode || ''})`,
                    html,
                });
            }
            // Send to Admin if admin email configured
            if (this.adminEmail && this.adminEmail.includes('@')) {
                const adminHtml = (0, email_templates_1.renderAdminLeadAlert)({
                    type: 'TOUR_BOOKING',
                    title: `Đơn Đặt Tour Mới: ${data.tourTitle}`,
                    referenceCode: data.bookingCode,
                    customerName: data.customerName,
                    customerPhone: data.customerPhone,
                    customerEmail: data.customerEmail,
                    details: [
                        { label: 'Tên tour', value: data.tourTitle },
                        { label: 'Ngày khởi hành', value: data.departureDate || 'Chưa định ngày' },
                        { label: 'Số lượng khách', value: `${data.numberOfGuests || 1} khách` },
                        { label: 'Tổng tiền', value: (data.totalAmount || 0).toLocaleString('vi-VN') + ' đ' },
                        { label: 'Phương thức thanh toán', value: data.paymentMethod || 'Chuyển khoản' },
                    ],
                    notes: data.notes,
                });
                await this.sendMail({
                    to: this.adminEmail,
                    subject: `🚨 [LEAD MỚI] Đặt Tour: ${data.tourTitle} - Khách: ${data.customerName} (${data.customerPhone})`,
                    html: adminHtml,
                });
            }
        }
        catch (err) {
            console.error('[EmailService] Error in sendTourBookingNotification:', err?.message || err);
        }
    }
    /**
     * 2. Custom Tour Request: Send confirmation to Customer & Alert to Admin
     */
    async sendCustomTourNotification(data) {
        try {
            if (data.customerEmail && data.customerEmail.includes('@')) {
                const html = (0, email_templates_1.renderCustomTourConfirmation)(data);
                await this.sendMail({
                    to: data.customerEmail,
                    subject: `[4U Retreat] Đã tiếp nhận yêu cầu may đo tour (#${data.requestCode || ''})`,
                    html,
                });
            }
            if (this.adminEmail && this.adminEmail.includes('@')) {
                const adminHtml = (0, email_templates_1.renderAdminLeadAlert)({
                    type: 'CUSTOM_TOUR',
                    title: `Yêu Cầu Tour May Đo Riêng (${data.destination || 'Theo tư vấn'})`,
                    referenceCode: data.requestCode,
                    customerName: data.customerName,
                    customerPhone: data.customerPhone,
                    customerEmail: data.customerEmail,
                    details: [
                        { label: 'Điểm đến', value: data.destination || 'Chưa chọn cụ thể' },
                        { label: 'Thời lượng', value: `${data.durationDays || 3} ngày` },
                        { label: 'Số khách', value: `${data.numberOfGuests || 2} người` },
                        { label: 'Phong cách', value: data.travelStyle || 'Retreat & Chữa lành' },
                        { label: 'Dự kiến đi', value: data.departureMonth || 'Sớm nhất' },
                        { label: 'Ngân sách/khách', value: data.budgetPerPerson ? data.budgetPerPerson.toLocaleString('vi-VN') + ' đ' : 'Chưa định lượng' },
                        { label: 'Khung giờ hẹn gọi', value: data.preferredCallTime || 'Sáng (8h - 12h)' },
                    ],
                    notes: data.specialRequests,
                });
                await this.sendMail({
                    to: this.adminEmail,
                    subject: `🚨 [LEAD MỚI] Yêu Cầu Tour May Đo - Khách: ${data.customerName} (${data.customerPhone})`,
                    html: adminHtml,
                });
            }
        }
        catch (err) {
            console.error('[EmailService] Error in sendCustomTourNotification:', err?.message || err);
        }
    }
    /**
     * 3. Shop Order: Send confirmation to Customer & Alert to Admin
     */
    async sendShopOrderNotification(data) {
        try {
            if (data.customerEmail && data.customerEmail.includes('@')) {
                const html = (0, email_templates_1.renderShopOrderConfirmation)(data);
                await this.sendMail({
                    to: data.customerEmail,
                    subject: `[4U Kollection] Xác nhận đơn hàng #${data.orderCode || ''}`,
                    html,
                });
            }
            if (this.adminEmail && this.adminEmail.includes('@')) {
                const itemsSummary = (data.items || []).map(i => `${i.productTitle} (x${i.quantity})`).join(', ');
                const adminHtml = (0, email_templates_1.renderAdminLeadAlert)({
                    type: 'SHOP_ORDER',
                    title: `Đơn Hàng Mua Sắm Kollection Mới (#${data.orderCode || ''})`,
                    referenceCode: data.orderCode,
                    customerName: data.customerName,
                    customerPhone: data.customerPhone,
                    customerEmail: data.customerEmail,
                    details: [
                        { label: 'Tổng tiền', value: (data.totalAmount || 0).toLocaleString('vi-VN') + ' đ' },
                        { label: 'Sản phẩm', value: itemsSummary || 'Xem chi tiết đơn hàng' },
                        { label: 'Địa chỉ giao', value: data.shippingAddress || 'Chưa cung cấp' },
                        { label: 'Thanh toán', value: data.paymentMethod || 'COD' },
                    ],
                    notes: data.orderNotes,
                });
                await this.sendMail({
                    to: this.adminEmail,
                    subject: `🚨 [ĐƠN HÀNG MỚI] Kollection #${data.orderCode} - ${data.customerName} (${data.totalAmount.toLocaleString('vi-VN')} đ)`,
                    html: adminHtml,
                });
            }
        }
        catch (err) {
            console.error('[EmailService] Error in sendShopOrderNotification:', err?.message || err);
        }
    }
    /**
     * 4. Consultation: Send confirmation to Customer & Alert to Admin
     */
    async sendConsultationNotification(data) {
        try {
            if (data.customerEmail && data.customerEmail.includes('@')) {
                const html = (0, email_templates_1.renderConsultationConfirmation)(data);
                await this.sendMail({
                    to: data.customerEmail,
                    subject: `[4U Retreat] Xác nhận đăng ký tư vấn dịch vụ`,
                    html,
                });
            }
            if (this.adminEmail && this.adminEmail.includes('@')) {
                const adminHtml = (0, email_templates_1.renderAdminLeadAlert)({
                    type: 'CONSULTATION',
                    title: `Khách Đăng Ký Tư Vấn Nhanh`,
                    customerName: data.customerName,
                    customerPhone: data.customerPhone,
                    customerEmail: data.customerEmail,
                    details: [
                        { label: 'Dịch vụ quan tâm', value: data.tourName || 'Tư vấn tổng quan' },
                        { label: 'Khung giờ hẹn gọi', value: data.preferredCallTime || 'Sáng (8h - 12h)' },
                    ],
                    notes: data.note,
                });
                await this.sendMail({
                    to: this.adminEmail,
                    subject: `🚨 [LEAD MỚI] Đăng Ký Tư Vấn - Khách: ${data.customerName} (${data.customerPhone})`,
                    html: adminHtml,
                });
            }
        }
        catch (err) {
            console.error('[EmailService] Error in sendConsultationNotification:', err?.message || err);
        }
    }
}
exports.EmailService = EmailService;
exports.emailService = new EmailService();
//# sourceMappingURL=email.service.js.map