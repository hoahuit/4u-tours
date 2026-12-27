import { BootMixin } from '@loopback/boot';
import { ApplicationConfig } from '@loopback/core';
import { RestExplorerComponent, RestExplorerBindings } from '@loopback/rest-explorer';
import { RepositoryMixin } from '@loopback/repository';
import { RestApplication, RestBindings } from '@loopback/rest';
import { ServiceMixin } from '@loopback/service-proxy';
import path from 'path';
import fs from 'fs';

import {
  securityHeadersMiddleware,
  globalRateLimiter,
  authRateLimiter,
  formsAndUploadRateLimiter,
  getCorsConfig,
} from './middleware/security.middleware';

export { ApplicationConfig };

export class Backend4uApplication extends BootMixin(
  ServiceMixin(RepositoryMixin(RestApplication)),
) {
  constructor(options: ApplicationConfig = {}) {
    super(options);

    // Increase JSON body parser limit to 50MB for high-res photo uploads
    this.bind(RestBindings.REQUEST_BODY_PARSER_OPTIONS).to({
      json: { limit: '50mb' },
      urlencoded: { limit: '50mb', extended: true },
      text: { limit: '50mb' },
      raw: { limit: '50mb' },
    });

    // 1. Helmet HTTP Security Headers (OWASP compliant)
    this.expressMiddleware('middleware.helmet', securityHeadersMiddleware);

    // 2. Global Rate Limiter (150 req/min)
    this.expressMiddleware('middleware.rateLimit.global', globalRateLimiter);

    // 3. Auth Login Rate Limiter (10 req/15min)
    this.expressMiddleware('middleware.rateLimit.auth', authRateLimiter);

    // 4. Form Submit & Upload Rate Limiter (30 req/min)
    this.expressMiddleware('middleware.rateLimit.forms', formsAndUploadRateLimiter);

    // Configure static folder for uploaded files
    const uploadsPath = path.join(__dirname, '../public/uploads');
    if (!fs.existsSync(uploadsPath)) {
      fs.mkdirSync(uploadsPath, { recursive: true });
    }
    this.static('/uploads', uploadsPath);
    this.static('/files', uploadsPath);

    // Enable CORS for frontend clients
    this.bind('rest.cors').to(getCorsConfig());


    // Configure Swagger REST Explorer
    this.configure(RestExplorerBindings.COMPONENT).to({
      path: '/explorer',
    });
    this.component(RestExplorerComponent);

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
