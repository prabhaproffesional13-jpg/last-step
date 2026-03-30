const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./utils/db');
const authRoutes = require('./routes/auth');
const quizRoutes = require('./routes/quiz');
const studentRoutes = require('./routes/student');
const trainerRoutes = require('./routes/trainer');
const courseRoutes = require('./routes/course');
const certificateRoutes = require('./routes/certificate');
const adminRoutes = require('./routes/admin');

dotenv.config();

const app = express();

// Connect to Database
connectDB();

// Middlewares
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/quiz', quizRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/trainer', trainerRoutes);
app.use('/api/course', courseRoutes);
app.use('/api/certificate', certificateRoutes);
app.use('/api/admin', adminRoutes);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server started on port ${PORT}`);
});
