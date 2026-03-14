const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const app = express();

// 1. Automatically create 'uploads' folder if it doesn't exist
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

// 2. Configure Multer Storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, 'uploads/');
    },
    filename: (req, file, cb) => {
        // Renames file to: timestamp + original extension (e.g., 1715432.jpg)
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage: storage });

// 3. Middlewares
app.use(express.static('.'));             // Serves index.html and download.jpg
app.use('/uploads', express.static('uploads')); // Serves uploaded images

// 4. Routes
app.post('/upload', upload.single('image'), (req, res) => {
    if (!req.file) {
        return res.status(400).send('No file uploaded.');
    }
    // Sending a JSON response is better for the frontend to handle
    res.status(200).json({ message: 'Success! Image uploaded.', file: req.file.filename });
});

// 5. Start Server
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`\n🚀 Server is running!`);
    console.log(`🔗 Click here: http://localhost:${PORT}`);
});