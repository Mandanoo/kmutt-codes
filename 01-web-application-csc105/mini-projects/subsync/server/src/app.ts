import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import authRoutes from './routes/auth.route.js';
import subscriptionRoutes from "./routes/subscription.route.js";
import reminderRoutes from "./routes/reminder.route.js";
import webhookRoutes from "./routes/webhook.route.js";
import categoryRoutes from "./routes/category.route.js";
import paymentRoutes from "./routes/payment.route.js";
import reviewPeriodRoutes from "./routes/reviewPeriod.route.js";

const app = express();

app.use(cors({
  origin(origin, callback) {
    if (!origin) {
      callback(null, true);
      return;
    }

    const isLocalDevOrigin = /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(origin);

    if (isLocalDevOrigin) {
      callback(null, true);
      return;
    }

    callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
}));

app.use(cookieParser());

app.use('/api/webhooks', webhookRoutes);

app.use(express.json({ limit: "6mb" }));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.use('/api/auth', authRoutes);
app.use('/api/subscriptions', subscriptionRoutes);
app.use('/api/reminders', reminderRoutes);
app.use('/api/categories', categoryRoutes);
app.use('/api/review-periods', reviewPeriodRoutes);
app.use('/api/payments', paymentRoutes);

export default app;
