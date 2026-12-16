const jwt = require('jsonwebtoken');

function auth(req, res, next) {
    try {
        const header = req.headers.authorization || '';

        if (!header.startsWith('Bearer ')) {
            return res.status(401).json({
                error: 'Bạn cần đăng nhập'
            });
        }

        req.user = jwt.verify(
            header.substring(7),
            process.env.JWT_SECRET, { algorithms: ['HS256'] }
        );

        next();
    } catch (error) {
        res.status(401).json({
            error: 'Token không hợp lệ hoặc đã hết hạn'
        });
    }
}

function role(...roles) {
    return function(req, res, next) {
        if (!req.user) {
            return res.status(401).json({
                error: 'Chưa đăng nhập'
            });
        }

        if (!roles.includes(req.user.role)) {
            return res.status(403).json({
                error: 'Bạn không có quyền truy cập'
            });
        }

        next();
    };
}

module.exports = { auth, role };