import { Backend4uApplication, ApplicationConfig } from './application';
import * as dotenv from 'dotenv';
import dns from 'dns';

try {
  dns.setDefaultResultOrder('ipv4first');
} catch (dnsErr) {
  // Ignored if Node.js version is lower than v17
}

dotenv.config();

export * from './application';

export async function main(options: ApplicationConfig = {}) {
  const port = parseInt(process.env.PORT || '3001', 10);
  const host = process.env.HOST || '127.0.0.1';

  const opts: ApplicationConfig = {
    ...options,
    rest: {
      port,
      host,
      requestBodyParser: {
        json: { limit: '50mb' },
        urlencoded: { limit: '50mb', extended: true },
        text: { limit: '50mb' },
        raw: { limit: '50mb' },
      },
      gracePeriodForClose: 5000,
      openApiSpec: {
        setServersFromRequest: true,
      },
    },
  };


  const app = new Backend4uApplication(opts);
  await app.boot();
  await app.start();

  const url = app.restServer.url;
  console.log(`====================================================`);
  console.log(`🚀 4U RETREAT BACKEND API IS RUNNING ON LOOPBACK 4`);
  console.log(`👉 Server URL: ${url}`);
  console.log(`👉 OpenAPI Explorer: ${url}/explorer`);
  console.log(`👉 Connected DB Server: ${process.env.DB_HOST || process.env.DB_SERVER || '127.0.0.1'}`);
  console.log(`👉 Connected DB Name: ${process.env.DB_NAME || 'traveltour4u'}`);
  console.log(`====================================================`);

  return app;
}

if (require.main === module) {
  main().catch(err => {
    console.error('Cannot start the application.', err);
    process.exit(1);
  });
}
