import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import botsRouter from "./routes/bots.js";

// Load environment variables
dotenv.config();

const app = express();
const PORT = process.env.BACKEND_PORT || 3001;
const NODE_ENV = process.env.NODE_ENV || "development";

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
  })
);

// Routes
app.use("/api/bots", botsRouter);

// Health check endpoint
app.get("/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Root endpoint
app.get("/", (_req, res) => {
  res.json({
    name: "HACKR Backend API",
    version: "1.0.0",
    endpoints: {
      "POST /api/bots/kahoot": "Spawn Kahoot bots",
      "POST /api/bots/blooket": "Spawn Blooket bots (not implemented)",
      "GET /health": "Health check",
    },
  });
});

// 404 handler
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: "Endpoint not found",
    error: `POST ${req.path}`,
  });
});

// Error handler
app.use(
  (
    err: Error,
    _req: express.Request,
    res: express.Response,
    _next: express.NextFunction
  ) => {
    console.error("[Error]", err);
    res.status(500).json({
      success: false,
      message: "Internal server error",
      error: NODE_ENV === "development" ? err.message : "Unknown error",
    });
  }
);

// Start server
const server = app.listen(PORT, () => {
  console.log(`\n🎮 HACKR Backend API`);
  console.log(`📡 Server running on http://localhost:${PORT}`);
  console.log(`🔗 CORS enabled for http://localhost:5173`);
  console.log(`🌍 Environment: ${NODE_ENV}\n`);
});

// Graceful shutdown
process.on("SIGTERM", () => {
  console.log("SIGTERM received, shutting down gracefully");
  server.close(() => {
    console.log("Server closed");
    process.exit(0);
  });
});

export default app;
