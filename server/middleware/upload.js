const fs = require("fs");
const path = require("path");
const multer = require("multer");

const uploadsDir = path.join(__dirname, "..", "uploads");
if (!fs.existsSync(uploadsDir)) {
	try {
		fs.mkdirSync(uploadsDir, { recursive: true });
	} catch (_) {
		// ignore
	}
}

const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, uploadsDir);
	},
	filename: function (req, file, cb) {
		const safeName = file.originalname.replace(/\s+/g, "_");
		cb(null, Date.now() + "_" + safeName);
	}
});

const upload = multer({ storage });

module.exports = { upload, uploadsDir };


