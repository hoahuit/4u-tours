"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Backend4uApplication = void 0;
const boot_1 = require("@loopback/boot");
const rest_explorer_1 = require("@loopback/rest-explorer");
const repository_1 = require("@loopback/repository");
const rest_1 = require("@loopback/rest");
const service_proxy_1 = require("@loopback/service-proxy");
const path_1 = __importDefault(require("path"));
const fs_1 = __importDefault(require("fs"));
const security_middleware_1 = require("./middleware/security.middleware");
class Backend4uApplication extends (0, boot_1.BootMixin)((0, service_proxy_1.ServiceMixin)((0, repository_1.RepositoryMixin)(rest_1.RestApplication))) {
    constructor(options = {}) {
        super(options);
        // Increase JSON body parser limit to 50MB for high-res photo uploads
        this.bind(rest_1.RestBindings.REQUEST_BODY_PARSER_OPTIONS).to({
            json: { limit: '50mb' },
            urlencoded: { limit: '50mb', extended: true },
            text: { limit: '50mb' },
            raw: { limit: '50mb' },
        });
        // 1. Helmet HTTP Security Headers (OWASP compliant)
        this.expressMiddleware('middleware.helmet', security_middleware_1.securityHeadersMiddleware);
        // 2. Global Rate Limiter (150 req/min)
        this.expressMiddleware('middleware.rateLimit.global', security_middleware_1.globalRateLimiter);
        // 3. Auth Login Rate Limiter (10 req/15min)
        this.expressMiddleware('middleware.rateLimit.auth', security_middleware_1.authRateLimiter);
        // 4. Form Submit & Upload Rate Limiter (30 req/min)
        this.expressMiddleware('middleware.rateLimit.forms', security_middleware_1.formsAndUploadRateLimiter);
        // Configure static folder for uploaded files
        const uploadsPath = path_1.default.join(__dirname, '../public/uploads');
        if (!fs_1.default.existsSync(uploadsPath)) {
            fs_1.default.mkdirSync(uploadsPath, { recursive: true });
        }
        this.static('/uploads', uploadsPath);
        this.static('/files', uploadsPath);
        // Enable CORS for frontend clients
        this.bind('rest.cors').to((0, security_middleware_1.getCorsConfig)());
        // Configure Swagger REST Explorer
        this.configure(rest_explorer_1.RestExplorerBindings.COMPONENT).to({
            path: '/explorer',
        });
        this.component(rest_explorer_1.RestExplorerComponent);
        this.projectRoot = __dirname;
        this.bootOptions = {
            controllers: {
                dirs: ['controllers'],
                extensions: ['.controller.js'],
                nested: true,
            },
        };
    }
}
exports.Backend4uApplication = Backend4uApplication;
//# sourceMappingURL=application.js.map