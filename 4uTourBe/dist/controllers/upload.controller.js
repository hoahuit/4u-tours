"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UploadController = void 0;
const rest_1 = require("@loopback/rest");
const core_1 = require("@loopback/core");
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
let UploadController = class UploadController {
    constructor(req, res) {
        this.req = req;
        this.res = res;
    }
    async uploadFile(body) {
        const uploadDir = path_1.default.join(__dirname, '../../public/uploads');
        if (!fs_1.default.existsSync(uploadDir)) {
            fs_1.default.mkdirSync(uploadDir, { recursive: true });
        }
        const hostUrl = `${this.req.protocol}://${this.req.get('host') || '127.0.0.1:3001'}`;
        let originalName = (body && (body.filename || body.name)) || 'image.jpg';
        let base64Content = (body && (body.data || body.file)) || '';
        if (typeof body === 'string') {
            try {
                const parsed = JSON.parse(body);
                originalName = parsed.filename || parsed.name || originalName;
                base64Content = parsed.data || parsed.file || base64Content;
            }
            catch (parseErr) {
                // Fallback gracefully if body string is raw base64 or custom payload
            }
        }
        if (base64Content) {
            try {
                const cleanBase64 = base64Content.replace(/^data:image\/\w+;base64,/, '');
                const imageBuffer = Buffer.from(cleanBase64, 'base64');
                // Security check: File size limit (10MB max)
                const MAX_FILE_SIZE_BYTES = 10 * 1024 * 1024;
                if (imageBuffer.length > MAX_FILE_SIZE_BYTES) {
                    throw new rest_1.HttpErrors.BadRequest('Kích thước tập tin hình ảnh vượt quá giới hạn cho phép (10MB)!');
                }
                // Security check: Extension Whitelist (Sonar Security / Path Traversal / Executable Prevention)
                const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'];
                let ext = (path_1.default.extname(originalName) || '.jpg').toLowerCase();
                if (!ALLOWED_EXTENSIONS.includes(ext)) {
                    throw new rest_1.HttpErrors.BadRequest(`Định dạng tập tin "${ext}" không hợp lệ. Chỉ chấp nhận các định dạng ảnh: ${ALLOWED_EXTENSIONS.join(', ')}`);
                }
                let nameWithoutExt = path_1.default.basename(originalName, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
                if (!nameWithoutExt)
                    nameWithoutExt = `img_${Date.now()}`;
                let finalFilename = `${nameWithoutExt}${ext}`;
                let targetFilePath = path_1.default.join(uploadDir, finalFilename);
                if (fs_1.default.existsSync(targetFilePath)) {
                    finalFilename = `${Date.now()}_${nameWithoutExt}${ext}`;
                    targetFilePath = path_1.default.join(uploadDir, finalFilename);
                }
                // Path Traversal Security Verification (Rule 10)
                const resolvedTarget = path_1.default.resolve(targetFilePath);
                const resolvedUploadDir = path_1.default.resolve(uploadDir);
                if (!resolvedTarget.startsWith(resolvedUploadDir)) {
                    throw new rest_1.HttpErrors.BadRequest('Tên tập tin chứa đường dẫn không hợp lệ!');
                }
                fs_1.default.writeFileSync(targetFilePath, imageBuffer);
                return {
                    success: true,
                    filename: finalFilename,
                    url: `/uploads/${finalFilename}`,
                    fileUrl: `${hostUrl}/uploads/${finalFilename}`,
                };
            }
            catch (err) {
                if (err instanceof rest_1.HttpErrors.HttpError)
                    throw err;
                throw new rest_1.HttpErrors.InternalServerError('Đã xảy ra lỗi hệ thống khi lưu tập tin hình ảnh.');
            }
        }
        throw new rest_1.HttpErrors.BadRequest('Dữ liệu hình ảnh tải lên không hợp lệ hoặc bị trống!');
    }
    async listFiles() {
        const uploadDir = path_1.default.join(__dirname, '../../public/uploads');
        if (!fs_1.default.existsSync(uploadDir))
            return { files: [] };
        const files = fs_1.default.readdirSync(uploadDir);
        return { files };
    }
};
exports.UploadController = UploadController;
__decorate([
    (0, rest_1.post)('/upload'),
    (0, rest_1.response)(200, {
        description: 'Upload an image file to server public uploads directory',
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    properties: {
                        success: { type: 'boolean' },
                        filename: { type: 'string' },
                        url: { type: 'string' },
                        fileUrl: { type: 'string' },
                    },
                },
            },
        },
    }),
    __param(0, (0, rest_1.requestBody)({
        content: {
            'application/json': {
                schema: {
                    type: 'object',
                    properties: {
                        filename: { type: 'string' },
                        name: { type: 'string' },
                        data: { type: 'string' },
                        file: { type: 'string' },
                    },
                },
            },
        },
    })),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "uploadFile", null);
__decorate([
    (0, rest_1.get)('/uploads/files'),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], UploadController.prototype, "listFiles", null);
exports.UploadController = UploadController = __decorate([
    __param(0, (0, core_1.inject)(rest_1.RestBindings.Http.REQUEST)),
    __param(1, (0, core_1.inject)(rest_1.RestBindings.Http.RESPONSE)),
    __metadata("design:paramtypes", [Object, Object])
], UploadController);
//# sourceMappingURL=upload.controller.js.map