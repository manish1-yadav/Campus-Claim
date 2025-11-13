const express = require("express");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const cors = require("cors");
const path = require("path");
const { uploadsDir } = require("./middleware/upload");

// Load environment variables
dotenv.config({ path: path.join(__dirname, ".env") });

// Connect to MongoDB
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(cors());
app.use("/uploads", express.static(uploadsDir));

// Routes
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/items", require("./routes/itemRoutes"));
app.use("/api/admin", require("./routes/adminRoutes"));

// Health check
app.get("/api/health", (req, res) => {
	res.json({
		ok: true,
		env: process.env.NODE_ENV || "development",
		mongo: !!process.env.MONGO_URI
	});
});

// Start server
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

// Handle server errors
server.on("error", (error) => {
	if (error.code === "EADDRINUSE") {
		console.error(`❌ Port ${PORT} is already in use. Please either:`);
		console.error(`   1. Stop the process using port ${PORT}`);
		console.error(`   2. Set a different PORT in your .env file`);
		process.exit(1);
	} else {
		console.error("❌ Server error:", error);
		process.exit(1);
	}
});
