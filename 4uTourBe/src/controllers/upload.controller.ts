import { post, get, requestBody, response, RestBindings, Request, Response, HttpErrors } from '@loopback/rest';
import { inject } from '@loopback/core';
import fs from 'fs';
import path from 'path';

export class UploadController {
  constructor(
    @inject(RestBindings.Http.REQUEST) private req: Request,
    @inject(RestBindings.Http.RESPONSE) private res: Response,
  ) {}

  @post('/upload')
  @response(200, {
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
  })
  async uploadFile(
    @requestBody({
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
    })
    body: any,
  ): Promise<{ success: boolean; filename: string; url: string; fileUrl: string }> {
    const uploadDir = path.join(__dirname, '../../public/uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }

    const hostUrl = `${this.req.protocol}://${this.req.get('host') || '127.0.0.1:3001'}`;

    let originalName = (body && (body.filename || body.name)) || 'image.jpg';
    let base64Content = (body && (body.data || body.file)) || '';

    if (typeof body === 'string') {
      try {
        const parsed = JSON.parse(body);
        originalName = parsed.filename || parsed.name || originalName;
        base64Content = parsed.data || parsed.file || base64Content;
      } catch (parseErr) {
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
          throw new HttpErrors.BadRequest('Kích thước tập tin hình ảnh vượt quá giới hạn cho phép (10MB)!');
        }

        // Security check: Extension Whitelist (Sonar Security / Path Traversal / Executable Prevention)
        const ALLOWED_EXTENSIONS = ['.jpg', '.jpeg', '.png', '.webp', '.gif', '.svg'];
        let ext = (path.extname(originalName) || '.jpg').toLowerCase();
        if (!ALLOWED_EXTENSIONS.includes(ext)) {
          throw new HttpErrors.BadRequest(
            `Định dạng tập tin "${ext}" không hợp lệ. Chỉ chấp nhận các định dạng ảnh: ${ALLOWED_EXTENSIONS.join(', ')}`
          );
        }

        let nameWithoutExt = path.basename(originalName, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
        if (!nameWithoutExt) nameWithoutExt = `img_${Date.now()}`;

        let finalFilename = `${nameWithoutExt}${ext}`;
        let targetFilePath = path.join(uploadDir, finalFilename);

        if (fs.existsSync(targetFilePath)) {
          finalFilename = `${Date.now()}_${nameWithoutExt}${ext}`;
          targetFilePath = path.join(uploadDir, finalFilename);
        }

        // Path Traversal Security Verification (Rule 10)
        const resolvedTarget = path.resolve(targetFilePath);
        const resolvedUploadDir = path.resolve(uploadDir);
        if (!resolvedTarget.startsWith(resolvedUploadDir)) {
          throw new HttpErrors.BadRequest('Tên tập tin chứa đường dẫn không hợp lệ!');
        }

        fs.writeFileSync(targetFilePath, imageBuffer);

        return {
          success: true,
          filename: finalFilename,
          url: `/uploads/${finalFilename}`,
          fileUrl: `${hostUrl}/uploads/${finalFilename}`,
        };
      } catch (err: any) {
        if (err instanceof HttpErrors.HttpError) throw err;
        throw new HttpErrors.InternalServerError('Đã xảy ra lỗi hệ thống khi lưu tập tin hình ảnh.');
      }
    }

    throw new HttpErrors.BadRequest('Dữ liệu hình ảnh tải lên không hợp lệ hoặc bị trống!');
  }

  @get('/uploads/files')
  async listFiles() {
    const uploadDir = path.join(__dirname, '../../public/uploads');
    if (!fs.existsSync(uploadDir)) return { files: [] };
    const files = fs.readdirSync(uploadDir);
    return { files };
  }
}
