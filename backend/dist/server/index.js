import express from "express";
import cors from "cors";
import helmet from "helmet";
import "dotenv/config";
// Routes
import supabaseTicketsRouter from "./routes/supabase-tickets";
import supabaseBookingsRouter from "./routes/supabase-bookings";
import supabasePaymentsRouter from "./routes/supabase-payments";
import authRouter from "./routes/auth";
import settingsRouter from "./routes/settings";
const app = express();
const PORT = process.env.PORT || 3001;
// Middleware
app.use(helmet());
app.use(cors({
    origin: process.env.CORS_ORIGIN || "http://localhost:5173",
    credentials: true,
}));
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));
// Request logging middleware
app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
    next();
});
// Health check
app.get("/health", (req, res) => {
    res.json({
        status: "ok",
        message: "BD TicketPro Backend API",
        timestamp: new Date().toISOString(),
    });
});
// Ping endpoint
app.get("/api/ping", (_req, res) => {
    res.json({
        message: "BD TicketPro API Server",
        status: "healthy",
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});
// API Routes
app.use("/api/auth", authRouter);
app.use("/api/tickets", supabaseTicketsRouter);
app.use("/api/bookings", supabaseBookingsRouter);
app.use("/api/payments", supabasePaymentsRouter);
app.use("/api/settings", settingsRouter);
// 404 handler for API routes
app.use("/api/*", (req, res) => {
    res.status(404).json({
        success: false,
        message: "API endpoint not found",
        path: req.path,
    });
});
// Error handler
app.use((err, req, res, next) => {
    console.error("Global error handler:", err);
    res.status(err.status || 500).json({
        success: false,
        message: err.message || "Internal server error",
        ...(process.env.NODE_ENV === "development" && { stack: err.stack }),
    });
});
// Start server
app.listen(PORT, () => {
    console.log(`✓ BD TicketPro Backend API running on http://localhost:${PORT}`);
    console.log(`✓ Environment: ${process.env.NODE_ENV || "development"}`);
    console.log(`✓ CORS Origin: ${process.env.CORS_ORIGIN || "http://localhost:5173"}`);
});
export default app;
//# sourceMappingURL=index.js.map