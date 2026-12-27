"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.getCorsConfig = exports.formsAndUploadRateLimiter = exports.authRateLimiter = exports.globalRateLimiter = exports.securityHeadersMiddleware = void 0;
const helmet_1 = __importDefault(require("helmet"));
const express_rate_limit_1 = __importDefault(require("express-rate-limit"));
/**
 * 1. HELMET SECURITY HEADERS (OWASP Standard)
 * Sets critical HTTP headers to protect against XSS, clickjacking, MIME-sniffing, etc.
 */
exports.securityHeadersMiddleware = (0, helmet_1.default)({
    contentSecurityPolicy: false,
    crossOriginEmbedderPolicy: false,
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    crossOriginOpenerPolicy: { policy: 'same-origin-allow-popups' },
    xContentTypeOptions: true,
    originAgentCluster: true,
    referrerPolicy: { policy: 'strict-origin-when-cross-origin' },
    frameguard: { action: 'sameorigin' },
    hidePoweredBy: true, // Hides X-Powered-By: Express/LoopBack
});
/**
 * 2. GLOBAL RATE LIMITER
 * Protects all general API endpoints against spam & DoS.
 * Limit: 150 requests / 1 minute / 1 IP
 */
exports.globalRateLimiter = (0, express_rate_limit_1.default)({
    windowMs: 60 * 1000,
    limit: 150,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    validate: { xForwardedForHeader: false },
    message: {
        success: false,
        error: {
            statusCode: 429,
            code: 'TOO_MANY_REQUESTS',
            message: 'Bạn đã gửi quá nhiều yêu cầu đến hệ thống. Vui lòng thử lại sau 1 phút.',
        },
    },
    skip: (req) => {
        // Skip CORS preflights, static asset uploads, and API documentation
        const path = req.path || req.originalUrl || '';
        if (req.method === 'OPTIONS')
            return true;
        if (path.startsWith('/uploads') || path.startsWith('/files'))
            return true;
        if (path.startsWith('/explorer'))
            return true;
        return false;
    },
});
/**
 * 3. AUTH RATE LIMITER
 * Strict protection against brute-force attacks on login endpoints.
 * Limit: 10 requests / 15 minutes / 1 IP
 */
exports.authRateLimiter = (0, express_rate_limit_1.default)({
    windowMs: 15 * 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    validate: { xForwardedForHeader: false },
    message: {
        success: false,
        error: {
            statusCode: 429,
            code: 'AUTH_RATE_LIMIT_EXCEEDED',
            message: 'Quá nhiều lần thử đăng nhập thất bại. Nhằm bảo vệ tài khoản, vui lòng thử lại sau 15 phút.',
        },
    },
    skip: (req) => {
        const path = req.path || req.originalUrl || '';
        // Only apply to POST /auth/login or other login paths
        if (req.method !== 'POST')
            return true;
        return !path.includes('/auth/login');
    },
});
/**
 * 4. UPLOAD & BOOKING / ORDER FORM RATE LIMITER
 * Prevents spamming file uploads, bookings, and orders.
 * Limit: 30 requests / 1 minute / 1 IP
 */
exports.formsAndUploadRateLimiter = (0, express_rate_limit_1.default)({
    windowMs: 60 * 1000,
    limit: 30,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    validate: { xForwardedForHeader: false },
    message: {
        success: false,
        error: {
            statusCode: 429,
            code: 'FORM_SUBMIT_RATE_LIMIT_EXCEEDED',
            message: 'Hệ thống nhận thấy thao tác gửi biểu mẫu hoặc tải file quá nhanh. Vui lòng chờ 1 phút và thử lại.',
        },
    },
    skip: (req) => {
        if (req.method === 'GET' || req.method === 'OPTIONS')
            return true;
        const path = req.path || req.originalUrl || '';
        const isTargetEndpoint = path.startsWith('/upload') ||
            path.includes('/tour-bookings') ||
            path.includes('/bookings') ||
            path.includes('/custom-tour-requests') ||
            path.includes('/custom-tours') ||
            path.includes('/consultations') ||
            path.includes('/shop-orders');
        return !isTargetEndpoint;
    },
});
/**
 * 5. CORS CONFIGURATION
 * Allows localhost development and configurable production frontend domains.
 */
function getCorsConfig() {
    const defaultAllowedOrigins = [
        'http://localhost:5173',
        'http://localhost:3000',
        'http://localhost:3001',
        'http://localhost:4173',
        'http://127.0.0.1:5173',
        'http://127.0.0.1:3000',
        'http://127.0.0.1:3001',
        'http://127.0.0.1:4173',
    ];
    const envOrigins = (process.env.ALLOWED_ORIGINS || '')
        .split(',')
        .map(origin => origin.trim())
        .filter(Boolean);
    const allowedOrigins = Array.from(new Set([...defaultAllowedOrigins, ...envOrigins]));
    return {
        origin: (origin, callback) => {
            // Allow requests with no origin (e.g. mobile apps, curl, server-to-server)
            if (!origin) {
                return callback(null, true);
            }
            // Allow all in dev mode or if wildcard is explicitly configured
            if (process.env.NODE_ENV !== 'production' || process.env.ALLOWED_ORIGINS === '*') {
                return callback(null, true);
            }
            if (allowedOrigins.includes(origin)) {
                return callback(null, true);
            }
            return callback(new Error(`Origin ${origin} not allowed by CORS security policy`));
        },
        methods: 'GET,HEAD,PUT,PATCH,POST,DELETE,OPTIONS',
        allowedHeaders: 'Content-Type,Authorization,X-Requested-With,Accept,Origin',
        credentials: true,
    };
}
exports.getCorsConfig = getCorsConfig;
//# sourceMappingURL=security.middleware.js.map