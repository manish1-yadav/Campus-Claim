// ./config/db.js
const mongoose = require("mongoose");

const connectDB = async () => {
	try {
		const mongoURI = process.env.MONGO_URI;
		if (!mongoURI) {
			throw new Error("MONGO_URI is not set in environment variables");
		}

		await mongoose.connect(mongoURI, {
			useNewUrlParser: true,
			useUnifiedTopology: true
		});

		console.log("MongoDB connected");
	} catch (error) {
		console.error("MongoDB connection error:", error.message);
		process.exit(1);
	}
};

module.exports = connectDB;
