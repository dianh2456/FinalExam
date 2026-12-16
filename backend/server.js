require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = Number(process.env.PORT || 3000);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(function(req, res, next) {
    console.log(
        new Date().toISOString(),
        req.method,
        req.originalUrl
    );

    next();
});

app.get('/', function(req, res) {
    res.render('index');
});

app.get('/api', function(req, res) {
    res.json({
        success: true,
        project: 'EVENTPASS X',
        edition: 'LUXE REBEL',
        version: '1.0.0',
        message: 'REST API đang hoạt động',
        endpoints: {
            website: '/',
            health: '/api/health',
            events: '/api/events',
            login: '/api/auth/login',
            register: '/api/auth/register',
            tickets: '/api/tickets',
            checkin: '/api/checkin',
            stats: '/api/stats',
            guests: '/api/guests'
        }
    });
});

app.get('/api/health', function(req, res) {
    const connected = mongoose.connection.readyState === 1;

    res.status(connected ? 200 : 503).json({
        success: connected,
        project: 'EVENTPASS X',
        edition: 'LUXE REBEL',
        database: connected ? 'Connected' : 'Disconnected',
        message: connected ?
            'Hệ thống đang hoạt động' :
            'Mất kết nối cơ sở dữ liệu'
    });
});

app.use('/api', require('./routes/api'));

app.use(function(req, res) {
    res.status(404).json({
        success: false,
        error: 'Không tìm thấy đường dẫn',
        path: req.originalUrl
    });
});

app.use(function(error, req, res, next) {
    if (res.headersSent) {
        return next(error);
    }

    console.error(error.message);

    if (error.code === 11000) {
        return res.status(409).json({
            success: false,
            error: 'Dữ liệu đã tồn tại'
        });
    }

    if (
        error.name === 'ValidationError' ||
        error.name === 'CastError' ||
        error.status === 400
    ) {
        return res.status(400).json({
            success: false,
            error: 'Dữ liệu không hợp lệ'
        });
    }

    res.status(500).json({
        success: false,
        error: 'Lỗi máy chủ'
    });
});

async function start() {
    if (!process.env.MONGO_URI) {
        throw new Error('Thiếu MONGO_URI trong file .env');
    }

    if (!process.env.JWT_SECRET ||
        process.env.JWT_SECRET.length < 32
    ) {
        throw new Error('JWT_SECRET tối thiểu 32 ký tự');
    }

    await mongoose.connect(process.env.MONGO_URI);

    console.log('MongoDB Connected');

    app.listen(PORT, '0.0.0.0', function() {
        console.log('====================================');
        console.log('     EVENTPASS X - LUXE REBEL');
        console.log('====================================');
        console.log('Server đang hoạt động');
        console.log('Website: http://localhost:' + PORT);
        console.log('REST API: http://localhost:' + PORT + '/api');
        console.log('Health: http://localhost:' + PORT + '/api/health');
        console.log('Events: http://localhost:' + PORT + '/api/events');
        console.log('====================================');
    });
}

start().catch(function(error) {
    console.error('Lỗi khởi động:', error.message);
    process.exit(1);
});