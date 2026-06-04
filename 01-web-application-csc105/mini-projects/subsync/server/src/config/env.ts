import dotenv from 'dotenv';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const envPath = [
      path.resolve(__dirname, '../../.env'),
      path.resolve(__dirname, '../../../.env'),
].find((candidate) => fs.existsSync(candidate));

dotenv.config(envPath ? { path: envPath } : undefined);

export const env = {
      port: Number(process.env.PORT) || 5001,
      databaseUrl: process.env.DATABASE_URL || "",
      jwtSecret: process.env.JWT_SECRET || "fallback-dev-secret",
      smtpUser: process.env.SMTP_USER || "",
      smtpPass: process.env.SMTP_PASS || "",
      fromEmail: process.env.FROM_EMAIL || "",
      qstashBaseUrl: process.env.QSTASH_URL || 'https://qstash-us-east-1.upstash.io',
      qstashToken: process.env.QSTASH_TOKEN || "",
      qstashCurrentSigningKey: process.env.QSTASH_CURRENT_SIGNING_KEY || "",
      qstashNextSigningKey: process.env.QSTASH_NEXT_SIGNING_KEY || "",
      appUrl: process.env.APP_URL || "http://localhost:5001",
};
