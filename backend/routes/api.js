const express = require('express');

const router = express.Router();

const c = require('../controllers/api');

const {
    auth,
    role
} = require('../middleware/auth');

// ========================================
// XU LY LOI BAT DONG BO
// ========================================

const wrap = function(fn) {
    return function(req, res, next) {
        Promise.resolve()
            .then(function() {
                return fn(req, res);
            })
            .catch(next);
    };
};

// ========================================
// PHAN QUYEN
// ========================================

const admin = [
    auth,
    role('admin')
];

const customer = [
    auth,
    role('customer')
];

const staff = [
    auth,
    role('admin', 'staff')
];

// ========================================
// 1. TAI KHOAN
// ========================================

router.post(
    '/auth/register',
    wrap(c.register)
);

router.post(
    '/auth/login',
    wrap(c.login)
);

// ========================================
// 2. SU KIEN
// ========================================

router.get(
    '/events',
    wrap(c.events)
);

router.get(
    '/events/:id',
    wrap(c.detail)
);

router.post(
    '/events',
    ...admin,
    wrap(c.create)
);

router.put(
    '/events/:id',
    ...admin,
    wrap(c.update)
);

router.delete(
    '/events/:id',
    ...admin,
    wrap(c.remove)
);

// ========================================
// 3. HANG VE VA KHU VUC SAN KHAU
// ========================================

router.get(
    '/events/:id/ticket-types',
    wrap(c.ticketTypes)
);

router.put(
    '/events/:id/ticket-types',
    ...admin,
    wrap(c.updateTicketTypes)
);

// ========================================
// 4. DAT VE DIEN TU
// ========================================

router.post(
    '/events/:id/book',
    ...customer,
    wrap(c.book)
);

router.get(
    '/tickets',
    auth,
    wrap(c.mine)
);

router.put(
    '/tickets/:id/cancel',
    ...customer,
    wrap(c.cancel)
);

// ========================================
// 5. CHECK-IN MA QR
// ========================================

router.post(
    '/checkin',
    ...staff,
    wrap(c.scan)
);

router.get(
    '/checkin/history',
    ...admin,
    wrap(c.history)
);

// ========================================
// 6. THONG KE VA DOANH THU
// ========================================

router.get(
    '/stats',
    ...admin,
    wrap(c.stats)
);

// ========================================
// 7. QUAN LY KHACH THAM DU
// ========================================

router.get(
    '/guests',
    ...admin,
    wrap(c.guests)
);

// ========================================
// EXPORT ROUTER
// ========================================

module.exports = router;