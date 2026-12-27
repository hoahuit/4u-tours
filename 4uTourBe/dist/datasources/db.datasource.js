"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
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
exports.DbDataSource = void 0;
const core_1 = require("@loopback/core");
const repository_1 = require("@loopback/repository");
const dotenv = __importStar(require("dotenv"));
const dns_1 = __importDefault(require("dns"));
try {
    dns_1.default.setDefaultResultOrder('ipv4first');
}
catch (e) {
    // Ignored if Node version < 17
}
dotenv.config();
/**
 * Parses Database connection string into LoopBack 4 DataSource configuration properties.
 * Handles formats like:
 * - mysql://root:password@localhost:3306/traveltour4u
 * - postgresql://user:password@localhost:5432/traveltour4u
 */
function parseDatabaseUrl(urlStr) {
    if (!urlStr)
        return {};
    const parsed = {};
    if (urlStr.startsWith('mysql://')) {
        parsed.connector = 'mysql';
    }
    else if (urlStr.startsWith('postgresql://') || urlStr.startsWith('postgres://')) {
        parsed.connector = 'postgresql';
    }
    try {
        const u = new URL(urlStr);
        parsed.host = u.hostname;
        if (u.port)
            parsed.port = parseInt(u.port, 10);
        if (u.username)
            parsed.user = decodeURIComponent(u.username);
        if (u.password)
            parsed.password = decodeURIComponent(u.password);
        if (u.pathname && u.pathname !== '/') {
            parsed.database = decodeURIComponent(u.pathname.replace(/^\//, ''));
        }
        const sslParam = u.searchParams.get('ssl') || u.searchParams.get('sslmode');
        if (sslParam) {
            parsed.ssl = sslParam !== 'disable' && sslParam !== 'false';
        }
        return parsed;
    }
    catch (e) {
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
const config = {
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
let DbDataSource = class DbDataSource extends repository_1.juggler.DataSource {
    constructor(dsConfig = config) {
        super(dsConfig);
    }
    async start() {
        // Keep MySQL connection alive and prevent wait_timeout / ECONNRESET errors
        if (!this.heartbeatTimer) {
            this.heartbeatTimer = setInterval(async () => {
                try {
                    if (this.connected) {
                        await this.execute('SELECT 1');
                    }
                }
                catch (err) {
                    console.warn('⚠️ [DbDataSource] Heartbeat ping (auto-reconnecting):', err?.message || err);
                }
            }, 30000);
            this.heartbeatTimer.unref();
        }
    }
    async stop() {
        if (this.heartbeatTimer) {
            clearInterval(this.heartbeatTimer);
            this.heartbeatTimer = undefined;
        }
        await super.stop?.();
    }
};
exports.DbDataSource = DbDataSource;
DbDataSource.dataSourceName = 'db';
DbDataSource.defaultConfig = config;
exports.DbDataSource = DbDataSource = __decorate([
    (0, core_1.lifeCycleObserver)('datasource'),
    __param(0, (0, core_1.inject)('datasources.config.db', { optional: true })),
    __metadata("design:paramtypes", [Object])
], DbDataSource);
//# sourceMappingURL=db.datasource.js.map