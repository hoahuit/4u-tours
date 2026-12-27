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
var __importStar = (this && this.__importStar) || function (mod) {
    if (mod && mod.__esModule) return mod;
    var result = {};
    if (mod != null) for (var k in mod) if (k !== "default" && Object.prototype.hasOwnProperty.call(mod, k)) __createBinding(result, mod, k);
    __setModuleDefault(result, mod);
    return result;
};
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.main = void 0;
const application_1 = require("./application");
const dotenv = __importStar(require("dotenv"));
const dns_1 = __importDefault(require("dns"));
try {
    dns_1.default.setDefaultResultOrder('ipv4first');
}
catch (dnsErr) {
    // Ignored if Node.js version is lower than v17
}
dotenv.config();
__exportStar(require("./application"), exports);
async function main(options = {}) {
    const port = parseInt(process.env.PORT || '3001', 10);
    const host = process.env.HOST || '127.0.0.1';
    const opts = {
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
    const app = new application_1.Backend4uApplication(opts);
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
exports.main = main;
if (require.main === module) {
    main().catch(err => {
        console.error('Cannot start the application.', err);
        process.exit(1);
    });
}
//# sourceMappingURL=index.js.map