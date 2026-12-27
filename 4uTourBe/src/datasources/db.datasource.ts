import { inject, lifeCycleObserver, LifeCycleObserver } from '@loopback/core';
import { juggler } from '@loopback/repository';
import * as dotenv from 'dotenv';
import dns from 'dns';

try {
  dns.setDefaultResultOrder('ipv4first');
} catch (e) {
  // Ignored if Node version < 17
}

dotenv.config();

interface ParsedDbConfig {
  connector?: string;
  host?: string;
  port?: number;
  database?: string;
  user?: string;
  password?: string;
  ssl?: boolean;
}

/**
 * Parses Database connection string into LoopBack 4 DataSource configuration properties.
 * Handles formats like:
 * - mysql://root:password@localhost:3306/traveltour4u
 * - postgresql://user:password@localhost:5432/traveltour4u
 */
function parseDatabaseUrl(urlStr: string): ParsedDbConfig {
  if (!urlStr) return {};

  const parsed: ParsedDbConfig = {};

  if (urlStr.startsWith('mysql://')) {
    parsed.connector = 'mysql';
  } else if (urlStr.startsWith('postgresql://') || urlStr.startsWith('postgres://')) {
    parsed.connector = 'postgresql';
  }

  try {
    const u = new URL(urlStr);
    parsed.host = u.hostname;
    if (u.port) parsed.port = parseInt(u.port, 10);
    if (u.username) parsed.user = decodeURIComponent(u.username);
    if (u.password) parsed.password = decodeURIComponent(u.password);
    if (u.pathname && u.pathname !== '/') {
      parsed.database = decodeURIComponent(u.pathname.replace(/^\//, ''));
    }
    const sslParam = u.searchParams.get('ssl') || u.searchParams.get('sslmode');
    if (sslParam) {
      parsed.ssl = sslParam !== 'disable' && sslParam !== 'false';
    }
    return parsed;
  } catch (e) {
    console.warn('⚠️ Could not parse DATABASE_URL with URL constructor:', e);
  }

  return parsed;
}

const dbUrlConfig = process.env.DATABASE_URL ? parseDatabaseUrl(process.env.DATABASE_URL) : {};

const connector = dbUrlConfig.connector || process.env.DB_CONNECTOR || 'mysql';
const host = dbUrlConfig.host || process.env.DB_HOST || process.env.DB_SERVER || 'localhost';
const database = dbUrlConfig.database || process.env.DB_NAME || 'traveltour4u';
const defaultUser = connector === 'mysql' ? 'root' : 'postgres';
const defaultPort = connector === 'mysql' ? 3306 : 5432;
const user = dbUrlConfig.user || process.env.DB_USER || defaultUser;
const password = dbUrlConfig.password ?? (process.env.DB_PASSWORD || '');
const port = dbUrlConfig.port || parseInt(process.env.DB_PORT || String(defaultPort), 10);
const ssl = dbUrlConfig.ssl ?? (process.env.DB_SSL === 'true');

const config: any = {
  name: 'db',
  connector,
  host,
  port,
  database,
  user,
  password,
  ssl: ssl ? { rejectUnauthorized: false } : false,
  connectionLimit: 10,
  connectTimeout: 30000,
  acquireTimeout: 30000,
  waitForConnections: true,
  queueLimit: 0,
  enableKeepAlive: true,
  keepAliveInitialDelay: 10000,
  idleTimeout: 30000,
  maxIdle: 5,
  ...(connector !== 'mysql' && process.env.DATABASE_URL ? { url: process.env.DATABASE_URL } : {}),
};

@lifeCycleObserver('datasource')
export class DbDataSource extends juggler.DataSource implements LifeCycleObserver {
  static dataSourceName = 'db';
  static readonly defaultConfig = config;
  private heartbeatTimer?: NodeJS.Timeout;

  constructor(
    @inject('datasources.config.db', { optional: true })
    dsConfig: object = config,
  ) {
    super(dsConfig);
  }

  async start(): Promise<void> {
    // Keep MySQL connection alive and prevent wait_timeout / ECONNRESET errors
    if (!this.heartbeatTimer) {
      this.heartbeatTimer = setInterval(async () => {
        try {
          if (this.connected) {
            await this.execute('SELECT 1');
          }
        } catch (err: any) {
          console.warn('⚠️ [DbDataSource] Heartbeat ping (auto-reconnecting):', err?.message || err);
        }
      }, 30000);
      this.heartbeatTimer.unref();
    }
  }

  async stop(): Promise<void> {
    if (this.heartbeatTimer) {
      clearInterval(this.heartbeatTimer);
      this.heartbeatTimer = undefined;
    }
    await super.stop?.();
  }
}

