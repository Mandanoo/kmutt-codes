import dotenv from "dotenv";
import app from "./app.js";
import { prisma } from './database/prisma.js';
import * as reminderService from './services/reminder.service.js';

dotenv.config();

const port = Number(process.env.PORT) || 5001;

async function startServer() {
  try {
    await prisma.$connect();
    console.log("Database connected successfully");

    const server = app.listen(port, () => {
      console.log(`Server running at http://localhost:${port}`);
      console.log(`Health check: http://localhost:${port}/api/health`);
    });

    // Start background job to process due reminders every minute
    // This ensures reminders are delivered even when QStash is not configured
    setInterval(async () => {
      try {
        const result = await reminderService.processDueReminders();
        if (result.sent > 0) {
          console.log(`[Reminder Job] Processed ${result.processed} reminders, sent ${result.sent} emails`);
        }
      } catch (error) {
        console.error('[Reminder Job] Error processing reminders:', error);
      }
    }, 60000); // Run every 60 seconds

    console.log('[Reminder Job] Background reminder processor started');

    // Graceful shutdown
    process.on('SIGTERM', () => {
      console.log('SIGTERM received, shutting down gracefully...');
      server.close(() => {
        process.exit(0);
      });
    });
  } catch (error) {
    console.error("Databse connection failed: ", error);
    process.exit(1);
  }
}

startServer();
