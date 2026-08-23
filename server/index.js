import express from "express";
import mongoose from "mongoose";
import { clerkMiddleware } from "@clerk/express";
import cookieParser from "cookie-parser";
import cors from "cors";
import dotenv from "dotenv";
import rateLimit from "express-rate-limit";
import helmet from "helmet";

import userRoutes from "./routes/userRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";

import videoRoutes from "./routes/videoRoutes.js";
import shortRoutes from "./routes/shortRoutes.js";

import commentRoutes from "./routes/commentRoutes.js";
import likeRoutes from "./routes/likeRoutes.js";
import viewRoutes from "./routes/viewRoutes.js";
import searchRoutes from "./routes/searchRoutes.js";
import watchLaterRoutes from "./routes/watchLaterRoutes.js";
import playlistRoutes from "./routes/playlistRoutes.js";
import exploreRoutes from "./routes/exploreRoutes.js";
import subscriptionRoutes from "./routes/subscriptionRoutes.js";
import historyRoutes from "./routes/historyRoutes.js";
import notificationRoutes from "./routes/notificationRoutes.js";
import feedbackRoutes from "./routes/feedbackRoutes.js";
import reportRoutes from "./routes/reportRoutes.js";


dotenv.config();

const app = express();

app.use(helmet({
  crossOriginResourcePolicy: { policy: "cross-origin" },
  contentSecurityPolicy: false,
}));

const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: { message: "Too many requests. Please slow down." },
  standardHeaders: true,
  legacyHeaders: false,
});

const sanitizeObject = (obj) => {
  if (obj && typeof obj === "object") {
    Object.keys(obj).forEach((key) => {
      if (key.startsWith("$") || key.includes(".")) {
        delete obj[key];
      } else {
        sanitizeObject(obj[key]);
      }
    });
  }
};

const mongoSanitize = (req, res, next) => {
  if (req.body) sanitizeObject(req.body);
  if (req.params) sanitizeObject(req.params);
  next();
};

app.use(express.json({ limit: "1mb" }));
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

const authorizedParties = (
  process.env.CLERK_AUTHORIZED_PARTIES ||
  process.env.CLIENT_URL ||
  "http://localhost:5173"
)
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(clerkMiddleware({ authorizedParties }));

app.use(mongoSanitize);

app.use("/api/auth", generalLimiter, userRoutes);
app.use("/api/admin", generalLimiter, adminRoutes);
app.use("/api/videos", videoRoutes);
app.use("/api/shorts", generalLimiter, shortRoutes);
app.use("/api/comments", generalLimiter, commentRoutes);
app.use("/api/likes", generalLimiter, likeRoutes);
app.use("/api/views", generalLimiter, viewRoutes);
app.use("/api/search", generalLimiter, searchRoutes);
app.use("/api/watch-later", generalLimiter, watchLaterRoutes);
app.use("/api/playlists", generalLimiter, playlistRoutes);
app.use("/api/explore", generalLimiter, exploreRoutes);
app.use("/api/subscriptions", generalLimiter, subscriptionRoutes);
app.use("/api/history", generalLimiter, historyRoutes);
app.use("/api/notifications", generalLimiter, notificationRoutes);
app.use("/api/feedback", feedbackRoutes);
app.use("/api/reports", reportRoutes);
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    message: "Server is running",
    authProvider: "clerk",
  });
});

app.use((err, req, res, next) => {
  console.error(err.stack || err);
  res.status(err.status || 500).json({
    message: err.message || "Something went wrong.",
  });
});

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(process.env.PORT || 5000, () => {
      console.log(`Server running on port ${process.env.PORT || 5000}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
