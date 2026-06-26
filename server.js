const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");
const swaggerUi = require("swagger-ui-express");

const connectDB = require("./config/db");
const swaggerSpec = require("./config/swagger");

// Routes
const authRoutes = require("./routes/authRoutes");
const bookRoutes = require("./routes/bookRoutes");
const memberRoutes = require("./routes/memberRoutes");
const borrowRoutes = require("./routes/borrowRoutes");

// Load Environment Variables
dotenv.config();

// Connect Database
connectDB();

const app = express();

// ==============================
// Middleware
// ==============================

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());
app.use(helmet());
app.use(morgan("dev"));

// Rate Limiter
const limiter = rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 100,
    message: "Too many requests. Please try again later."
});

app.use(limiter);

// ==============================
// API Routes
// ==============================

app.use("/api/auth", authRoutes);

app.use("/api/books", bookRoutes);

app.use("/api/books", borrowRoutes);

app.use("/api/members", memberRoutes);

// ==============================
// Swagger Documentation
// ==============================

app.use(
    "/api-docs",
    swaggerUi.serve,
    swaggerUi.setup(swaggerSpec)
);

// ==============================
// Home Route
// ==============================

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "📚 Library Management System API is Running Successfully!"
    });
});

// ==============================
// 404 Handler
// ==============================

app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "API Route Not Found"
    });
});

// ==============================
// Start Server
// ==============================

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`🚀 Server running on port ${PORT}`);
    console.log(`📖 Swagger Docs: http://localhost:${PORT}/api-docs`);
});