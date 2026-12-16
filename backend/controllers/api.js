const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const crypto = require('crypto');

const {
    User,
    Event,
    Ticket,
    Log,
    TICKET_TIERS
} = require('../models');

// ==========================================
// EVENTPASS X - LUXE REBEL
// CAU HINH HANG VE
// ==========================================

const TIER_CONFIG = [{
        name: 'STANDARD',
        zone: 'Khu vực phổ thông',
        price: 1800000,
        ratio: 0.4,
        color: '#465e50',
        description: 'Trải nghiệm âm nhạc đầy cảm xúc',
        benefits: [
            'Vé điện tử QR',
            'Khu vực phổ thông'
        ]
    },
    {
        name: 'VIP',
        zone: 'Khu vực ưu tiên',
        price: 3500000,
        ratio: 0.3,
        color: '#9cacc1',
        description: 'Vị trí quan sát ưu tiên',
        benefits: [
            'Vé điện tử QR',
            'Vị trí ưu tiên',
            'Check-in ưu tiên',
            'Quà lưu niệm'
        ]
    },
    {
        name: 'PREMIUM',
        zone: 'Khu vực gần sân khấu',
        price: 6500000,
        ratio: 0.2,
        color: '#c9a653',
        description: 'Trải nghiệm sự kiện cao cấp',
        benefits: [
            'Vé điện tử QR',
            'Gần sân khấu',
            'Lối vào ưu tiên',
            'Bộ quà cao cấp'
        ]
    },
    {
        name: 'THE ONE',
        zone: 'Khu vực đặc biệt',
        price: 12500000,
        ratio: 0.1,
        color: '#b53b49',
        description: 'Trải nghiệm độc quyền',
        benefits: [
            'Vé điện tử QR',
            'Khu vực sát sân khấu',
            'Lối vào riêng',
            'Bộ quà đặc biệt'
        ]
    }
];

// ==========================================
// HAM HO TRO
// ==========================================

function validId(id) {
    return mongoose.isValidObjectId(id);
}

function createOrderCode() {
    return 'EPX-' + crypto.randomUUID().toUpperCase();
}

function createTicketTypes(capacity) {

    let allocated = 0;

    return TIER_CONFIG.map(function(item, index) {

        let amount;

        if (index === TIER_CONFIG.length - 1) {
            amount = capacity - allocated;
        } else {
            amount = Math.floor(capacity * item.ratio);
        }

        allocated += amount;

        return {
            name: item.name,
            zone: item.zone,
            price: item.price,
            capacity: amount,
            sold: 0,
            color: item.color,
            description: item.description,
            benefits: item.benefits,
            active: true
        };

    });

}

function eventFields(body) {

    const fields = [
        'name',
        'category',
        'description',
        'fullDescription',
        'tagline',
        'theme',
        'venue',
        'venueAddress',
        'date',
        'openingTime',
        'endingTime',
        'duration',
        'organizer',
        'dressCode',
        'dressColors',
        'ageLimit',
        'highlights',
        'activities',
        'schedule',
        'rules',
        'cancellationPolicy',
        'paymentPolicy',
        'faq',
        'gallery',
        'tags',
        'capacity',
        'price',
        'tier',
        'status',
        'image',
        'song',
        'artist',
        'featured'
    ];

    const data = {};

    for (const field of fields) {

        if (
            Object.prototype.hasOwnProperty.call(
                body,
                field
            )
        ) {
            data[field] = body[field];
        }

    }

    return data;
}

function eventResponse(event) {

    const data = typeof event.toObject === 'function' ?
        event.toObject() :
        event;

    data.remaining = Math.max(
        0,
        Number(data.capacity) - Number(data.sold)
    );

    data.isUpcoming =
        new Date(data.date).getTime() > Date.now();

    data.isSoldOut = data.remaining === 0;

    data.canBook =
        data.status === 'open' &&
        data.isUpcoming &&
        data.remaining > 0;

    data.fullDescription =
        data.fullDescription ||
        data.description ||
        '';

    data.organizer =
        data.organizer ||
        'EVENTPASS X ENTERTAINMENT';

    data.highlights = data.highlights || [];
    data.activities = data.activities || [];
    data.schedule = data.schedule || [];
    data.rules = data.rules || [];
    data.faq = data.faq || [];
    data.gallery = data.gallery || [];
    data.tags = data.tags || [];
    data.dressColors = data.dressColors || [];

    if (
        data.seatingEnabled &&
        Array.isArray(data.ticketTypes)
    ) {

        data.ticketTypes = data.ticketTypes.map(
            function(item) {

                return {
                    ...item,
                    remaining: Math.max(
                        0,
                        item.capacity - item.sold
                    )
                };

            }
        );

        const availableTypes = data.ticketTypes.filter(
            function(item) {
                return item.active && item.remaining > 0;
            }
        );

        data.minPrice = availableTypes.length ?
            Math.min(
                ...availableTypes.map(function(item) {
                    return item.price;
                })
            ) :
            data.price;

        data.maxPrice = data.ticketTypes.length ?
            Math.max(
                ...data.ticketTypes.map(function(item) {
                    return item.price;
                })
            ) :
            data.price;

        data.canBook =
            data.canBook && availableTypes.length > 0;

    } else {

        data.minPrice = data.price;
        data.maxPrice = data.price;

    }

    return data;
}

function validationError(res, error) {

    if (
        error.name === 'ValidationError' ||
        error.name === 'CastError'
    ) {
        return res.status(400).json({
            success: false,
            message: error.message
        });
    }

    throw error;
}

// ==========================================
// 01. DANG KY TAI KHOAN
// ==========================================

exports.register = async function(req, res) {

    const body = req.body || {};

    const name = String(body.name || '').trim();

    const email = String(body.email || '')
        .trim()
        .toLowerCase();

    const phone = String(body.phone || '').trim();

    const password = String(body.password || '');

    const confirmPassword = body.confirmPassword;

    if (!name || !email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Vui lòng nhập đầy đủ thông tin.'
        });
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        return res.status(400).json({
            success: false,
            message: 'Email không hợp lệ.'
        });
    }

    if (phone && !/^\+?[0-9]{9,15}$/.test(phone)) {
        return res.status(400).json({
            success: false,
            message: 'Số điện thoại không hợp lệ.'
        });
    }

    if (password.length < 8) {
        return res.status(400).json({
            success: false,
            message: 'Mật khẩu phải có ít nhất 8 ký tự.'
        });
    }

    if (
        confirmPassword !== undefined &&
        password !== confirmPassword
    ) {
        return res.status(400).json({
            success: false,
            message: 'Mật khẩu xác nhận không khớp.'
        });
    }

    const existing = await User.findOne({
        email: email
    });

    if (existing) {
        return res.status(409).json({
            success: false,
            message: 'Email đã được sử dụng.'
        });
    }

    try {

        const hashedPassword = await bcrypt.hash(
            password,
            12
        );

        const user = await User.create({
            name: name,
            email: email,
            phone: phone,
            password: hashedPassword,
            role: 'customer',
            active: true
        });

        return res.status(201).json({
            success: true,
            message: 'Đăng ký tài khoản thành công.',
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                phone: user.phone,
                role: user.role
            }
        });

    } catch (error) {

        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: 'Email đã được sử dụng.'
            });
        }

        return validationError(res, error);
    }

};

// ==========================================
// 02. DANG NHAP
// ==========================================

exports.login = async function(req, res) {

    const body = req.body || {};

    const email = String(body.email || '')
        .trim()
        .toLowerCase();

    const password = String(body.password || '');

    if (!email || !password) {
        return res.status(400).json({
            success: false,
            message: 'Vui lòng nhập email và mật khẩu.'
        });
    }

    const user = await User.findOne({
        email: email
    });

    if (!user) {
        return res.status(401).json({
            success: false,
            message: 'Email hoặc mật khẩu không chính xác.'
        });
    }

    const matched = await bcrypt.compare(
        password,
        user.password
    );

    if (!matched) {
        return res.status(401).json({
            success: false,
            message: 'Email hoặc mật khẩu không chính xác.'
        });
    }

    if (!user.active) {
        return res.status(403).json({
            success: false,
            message: 'Tài khoản đã bị khóa.'
        });
    }

    if (!process.env.JWT_SECRET) {
        throw new Error('JWT_SECRET chưa được cấu hình.');
    }

    const token = jwt.sign({
            id: user._id.toString(),
            role: user.role
        },
        process.env.JWT_SECRET, {
            expiresIn: '1d'
        }
    );

    await User.updateOne({
        _id: user._id
    }, {
        $set: {
            lastLogin: new Date()
        }
    });

    return res.json({
        success: true,
        message: 'Đăng nhập thành công.',
        token: token,
        id: user._id,
        name: user.name,
        email: user.email,
        phone: user.phone,
        avatar: user.avatar,
        role: user.role
    });

};

// ==========================================
// 03. DANH SACH SU KIEN
// ==========================================

exports.events = async function(req, res) {

    const events = await Event.find()
        .sort({
            date: 1
        });

    return res.json(
        events.map(eventResponse)
    );

};

// ==========================================
// 04. CHI TIET SU KIEN
// ==========================================

exports.detail = async function(req, res) {

    const id = req.params.id;

    if (!validId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Mã sự kiện không hợp lệ.'
        });
    }

    const event = await Event.findById(id);

    if (!event) {
        return res.status(404).json({
            success: false,
            message: 'Không tìm thấy sự kiện.'
        });
    }

    return res.json(
        eventResponse(event)
    );

};

// ==========================================
// 05. DANH SACH HANG VE
// ==========================================

exports.ticketTypes = async function(req, res) {

    if (!validId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: 'Mã sự kiện không hợp lệ.'
        });
    }

    const event = await Event.findById(
        req.params.id
    );

    if (!event) {
        return res.status(404).json({
            success: false,
            message: 'Không tìm thấy sự kiện.'
        });
    }

    const data = eventResponse(event);

    let types = data.ticketTypes || [];

    if (!data.seatingEnabled) {

        types = [{
            name: event.tier,
            zone: 'Khu vực sự kiện',
            price: event.price,
            capacity: event.capacity,
            sold: event.sold,
            remaining: data.remaining,
            active: true
        }];

    }

    return res.json({
        success: true,
        eventId: event._id,
        eventName: event.name,
        seatingEnabled: event.seatingEnabled,
        ticketTypes: types
    });

};

// ==========================================
// 06. THEM SU KIEN
// ==========================================

exports.create = async function(req, res) {

    const body = req.body || {};

    const data = eventFields(body);

    data.capacity = Number(data.capacity);

    if (!Number.isSafeInteger(data.capacity) ||
        data.capacity < 1
    ) {
        return res.status(400).json({
            success: false,
            message: 'Sức chứa phải là số nguyên lớn hơn 0.'
        });
    }

    if (!data.name ||
        !data.category ||
        !data.venue ||
        !data.date
    ) {
        return res.status(400).json({
            success: false,
            message: 'Vui lòng nhập đầy đủ thông tin sự kiện.'
        });
    }

    if (isNaN(new Date(data.date).getTime())) {
        return res.status(400).json({
            success: false,
            message: 'Ngày tổ chức không hợp lệ.'
        });
    }

    data.createdBy = req.user.id;
    data.sold = 0;

    data.seatingEnabled =
        body.seatingEnabled === true;

    if (data.seatingEnabled) {

        data.ticketTypes = createTicketTypes(
            data.capacity
        );

        const firstType = data.ticketTypes.find(
            function(item) {
                return item.capacity > 0;
            }
        );

        data.price = firstType.price;
        data.tier = firstType.name;

    }

    try {

        const event = await Event.create(data);

        return res.status(201).json({
            ...eventResponse(event),
            success: true,
            message: 'Tạo sự kiện thành công.',
            event: eventResponse(event)
        });

    } catch (error) {

        return validationError(res, error);

    }

};

// ==========================================
// 07. CAP NHAT SU KIEN
// ==========================================

exports.update = async function(req, res) {

    const id = req.params.id;

    if (!validId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Mã sự kiện không hợp lệ.'
        });
    }

    const event = await Event.findById(id);

    if (!event) {
        return res.status(404).json({
            success: false,
            message: 'Không tìm thấy sự kiện.'
        });
    }

    const originalSold = event.sold;
    const originalUpdatedAt = event.updatedAt;

    const data = eventFields(req.body || {});

    if (data.capacity !== undefined) {

        data.capacity = Number(data.capacity);

        if (!Number.isSafeInteger(data.capacity) ||
            data.capacity < 1 ||
            data.capacity < event.sold
        ) {
            return res.status(400).json({
                success: false,
                message: 'Sức chứa không hợp lệ.'
            });
        }

    }

    if (event.seatingEnabled) {

        if (
            data.capacity !== undefined &&
            data.capacity !== event.capacity
        ) {
            return res.status(400).json({
                success: false,
                message: 'Hãy chỉnh sức chứa trong mục quản lý hạng vé.'
            });
        }

        delete data.capacity;
        delete data.price;
        delete data.tier;

    }

    if (data.date !== undefined) {

        if (isNaN(new Date(data.date).getTime())) {
            return res.status(400).json({
                success: false,
                message: 'Ngày tổ chức không hợp lệ.'
            });
        }

    }

    try {

        event.set(data);

        await event.validate();

        const updated = await Event.findOneAndUpdate({
            _id: id,
            sold: originalSold,
            updatedAt: originalUpdatedAt
        }, {
            $set: data
        }, {
            new: true,
            runValidators: true
        });

        if (!updated) {
            return res.status(409).json({
                success: false,
                message: 'Dữ liệu đã thay đổi. Vui lòng tải lại.'
            });
        }

        return res.json({
            ...eventResponse(updated),
            success: true,
            message: 'Cập nhật sự kiện thành công.',
            event: eventResponse(updated)
        });

    } catch (error) {

        return validationError(res, error);

    }

};

// ==========================================
// 08. CAP NHAT HANG VE
// ==========================================

exports.updateTicketTypes = async function(req, res) {

    if (!validId(req.params.id)) {
        return res.status(400).json({
            success: false,
            message: 'Mã sự kiện không hợp lệ.'
        });
    }

    const event = await Event.findById(
        req.params.id
    );

    if (!event) {
        return res.status(404).json({
            success: false,
            message: 'Không tìm thấy sự kiện.'
        });
    }

    if (!event.seatingEnabled) {
        return res.status(400).json({
            success: false,
            message: 'Sự kiện chưa được nâng cấp nhiều hạng vé.'
        });
    }

    const body = req.body || {};
    const types = body.ticketTypes;

    if (!Array.isArray(types) ||
        types.length !== event.ticketTypes.length
    ) {
        return res.status(400).json({
            success: false,
            message: 'Danh sách hạng vé không hợp lệ.'
        });
    }

    const originalSold = event.sold;
    const originalUpdatedAt = event.updatedAt;

    const names = new Set();

    for (const item of types) {

        if (!item ||
            !TICKET_TIERS.includes(item.name) ||
            names.has(item.name)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Tên hạng vé không hợp lệ hoặc bị trùng.'
            });
        }

        names.add(item.name);

        const current = event.ticketTypes.find(
            function(type) {
                return type.name === item.name;
            }
        );

        if (!current) {
            return res.status(400).json({
                success: false,
                message: 'Không tìm thấy hạng vé.'
            });
        }

        const price = Number(item.price);
        const capacity = Number(item.capacity);

        if (!Number.isSafeInteger(price) ||
            price < 0
        ) {
            return res.status(400).json({
                success: false,
                message: 'Giá vé không hợp lệ.'
            });
        }

        if (!Number.isSafeInteger(capacity) ||
            capacity < current.sold
        ) {
            return res.status(400).json({
                success: false,
                message: 'Sức chứa không được nhỏ hơn số vé đã bán.'
            });
        }

        current.price = price;
        current.capacity = capacity;

        if (typeof item.active === 'boolean') {
            current.active = item.active;
        }

    }

    event.capacity = event.ticketTypes.reduce(
        function(total, item) {
            return total + item.capacity;
        },
        0
    );

    if (event.capacity < 1) {
        return res.status(400).json({
            success: false,
            message: 'Tổng sức chứa phải lớn hơn 0.'
        });
    }

    const activeTypes = event.ticketTypes
        .filter(function(item) {
            return item.active && item.capacity > 0;
        })
        .sort(function(a, b) {
            return a.price - b.price;
        });

    if (activeTypes.length > 0) {
        event.price = activeTypes[0].price;
        event.tier = activeTypes[0].name;
    }

    try {

        await event.validate();

        const updated = await Event.findOneAndUpdate({
            _id: event._id,
            sold: originalSold,
            updatedAt: originalUpdatedAt
        }, {
            $set: {
                ticketTypes: event.ticketTypes,
                capacity: event.capacity,
                price: event.price,
                tier: event.tier
            }
        }, {
            new: true,
            runValidators: true
        });

        if (!updated) {
            return res.status(409).json({
                success: false,
                message: 'Dữ liệu đã thay đổi. Vui lòng thử lại.'
            });
        }

        return res.json({
            success: true,
            message: 'Cập nhật hạng vé thành công.',
            event: eventResponse(updated)
        });

    } catch (error) {

        return validationError(res, error);

    }

};

// ==========================================
// 09. XOA SU KIEN
// ==========================================

exports.remove = async function(req, res) {

    const id = req.params.id;

    if (!validId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Mã sự kiện không hợp lệ.'
        });
    }

    const existingTicket = await Ticket.exists({
        event: id
    });

    if (existingTicket) {
        return res.status(409).json({
            success: false,
            message: 'Không thể xóa sự kiện đã phát hành vé.'
        });
    }

    const event = await Event.findOneAndDelete({
        _id: id,
        sold: 0
    });

    if (!event) {
        return res.status(409).json({
            success: false,
            message: 'Sự kiện không tồn tại hoặc đã có người đặt vé.'
        });
    }

    return res.json({
        success: true,
        message: 'Xóa sự kiện thành công.'
    });

};

// ==========================================
// 10. DAT VE DIEN TU
// ==========================================

exports.book = async function(req, res) {

    const id = req.params.id;
    const body = req.body || {};

    const quantity = body.quantity === undefined ?
        1 :
        Number(body.quantity);

    if (!validId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Mã sự kiện không hợp lệ.'
        });
    }

    if (!Number.isSafeInteger(quantity) ||
        quantity < 1 ||
        quantity > 10
    ) {
        return res.status(400).json({
            success: false,
            message: 'Chỉ được đặt từ 1 đến 10 vé mỗi lần.'
        });
    }

    const event = await Event.findById(id);

    if (!event) {
        return res.status(404).json({
            success: false,
            message: 'Không tìm thấy sự kiện.'
        });
    }

    if (
        event.status !== 'open' ||
        new Date(event.date).getTime() <= Date.now()
    ) {
        return res.status(400).json({
            success: false,
            message: 'Sự kiện đã ngừng nhận đặt vé.'
        });
    }

    let selectedType = null;
    let unitPrice = event.price;
    let tier = event.tier;
    let zone = 'Khu vực sự kiện';

    const filter = {
        _id: id,
        status: 'open',
        date: {
            $gt: new Date()
        },
        $expr: {
            $lte: [{
                    $add: ['$sold', quantity]
                },
                '$capacity'
            ]
        }
    };

    const increments = {
        sold: quantity
    };

    if (event.seatingEnabled) {

        if (body.ticketTypeId) {

            selectedType = event.ticketTypes.id(
                body.ticketTypeId
            );

        } else {

            const requestedTier = body.tier || event.tier;

            selectedType = event.ticketTypes.find(
                function(item) {
                    return item.name === requestedTier;
                }
            );

        }

        if (!selectedType || !selectedType.active) {
            return res.status(400).json({
                success: false,
                message: 'Hạng vé không tồn tại hoặc đã ngừng bán.'
            });
        }

        if (
            selectedType.capacity -
            selectedType.sold < quantity
        ) {
            return res.status(409).json({
                success: false,
                message: 'Hạng vé không còn đủ số lượng.'
            });
        }

        unitPrice = selectedType.price;
        tier = selectedType.name;
        zone = selectedType.zone;

        filter.seatingEnabled = true;

        filter.ticketTypes = {
            $elemMatch: {
                _id: selectedType._id,
                active: true,
                price: selectedType.price,
                capacity: selectedType.capacity,
                sold: {
                    $lte: selectedType.capacity - quantity
                }
            }
        };

        increments['ticketTypes.$.sold'] = quantity;

    } else {

        if (
            body.ticketTypeId ||
            (body.tier && body.tier !== event.tier)
        ) {
            return res.status(400).json({
                success: false,
                message: 'Hạng vé không hợp lệ.'
            });
        }

        filter.seatingEnabled = {
            $ne: true
        };

        filter.price = event.price;
        filter.tier = event.tier;

    }

    const orderCode = createOrderCode();

    const updatedEvent = await Event.findOneAndUpdate(
        filter, {
            $inc: increments
        }, {
            new: true
        }
    );

    if (!updatedEvent) {
        return res.status(409).json({
            success: false,
            message: 'Số lượng hoặc giá vé đã thay đổi. Vui lòng tải lại.'
        });
    }

    const ticketData = [];

    for (let i = 0; i < quantity; i++) {

        ticketData.push({
            event: event._id,
            user: req.user.id,
            code: crypto.randomUUID(),
            orderCode: orderCode,
            ticketTypeId: selectedType ?
                selectedType._id :
                null,
            price: unitPrice,
            tier: tier,
            zone: zone,
            status: 'valid'
        });

    }

    let tickets;

    try {

        tickets = await Ticket.insertMany(
            ticketData
        );

    } catch (error) {

        try {

            await Ticket.deleteMany({
                orderCode: orderCode
            });

            const rollbackFilter = {
                _id: event._id,
                sold: {
                    $gte: quantity
                }
            };

            const rollback = {
                sold: -quantity
            };

            if (selectedType) {

                rollbackFilter.ticketTypes = {
                    $elemMatch: {
                        _id: selectedType._id,
                        sold: {
                            $gte: quantity
                        }
                    }
                };

                rollback['ticketTypes.$.sold'] = -quantity;

            }

            const result = await Event.updateOne(
                rollbackFilter, {
                    $inc: rollback
                }
            );

            if (result.modifiedCount !== 1) {
                console.error(
                    'Không thể hoàn lại số lượng vé:',
                    orderCode
                );
            }

        } catch (rollbackError) {

            console.error(
                'Lỗi khôi phục đơn vé:',
                rollbackError.message
            );

        }

        throw error;

    }

    const firstTicket = tickets[0].toObject();

    let remaining =
        updatedEvent.capacity - updatedEvent.sold;

    if (selectedType) {

        const currentType = updatedEvent.ticketTypes.id(
            selectedType._id
        );

        remaining =
            currentType.capacity - currentType.sold;

    }

    return res.status(201).json({
        ...firstTicket,
        success: true,
        message: 'Đặt vé thành công.',
        orderCode: orderCode,
        eventName: event.name,
        quantity: quantity,
        tier: tier,
        zone: zone,
        unitPrice: unitPrice,
        total: unitPrice * quantity,
        remaining: remaining,
        eventRemaining: updatedEvent.capacity - updatedEvent.sold,
        paymentStatus: 'simulated',
        ticket: firstTicket,
        tickets: tickets
    });

};

// ==========================================
// 11. VE CUA TOI
// ==========================================

exports.mine = async function(req, res) {

    const tickets = await Ticket.find({
            user: req.user.id
        })
        .populate('event')
        .sort({
            createdAt: -1
        });

    return res.json(
        tickets.map(function(ticket) {

            const data = ticket.toObject();

            if (data.event) {
                data.event = eventResponse(data.event);
            }

            return data;

        })
    );

};

// ==========================================
// 12. HUY VE
// ==========================================

exports.cancel = async function(req, res) {

    const id = req.params.id;

    if (!validId(id)) {
        return res.status(400).json({
            success: false,
            message: 'Mã vé không hợp lệ.'
        });
    }

    const ticket = await Ticket.findOne({
        _id: id,
        user: req.user.id
    });

    if (!ticket) {
        return res.status(404).json({
            success: false,
            message: 'Không tìm thấy vé.'
        });
    }

    if (ticket.status !== 'valid') {
        return res.status(400).json({
            success: false,
            message: 'Chỉ có thể hủy vé chưa sử dụng.'
        });
    }

    const event = await Event.findById(
        ticket.event
    );

    if (!event) {
        return res.status(404).json({
            success: false,
            message: 'Sự kiện không tồn tại.'
        });
    }

    if (new Date(event.date).getTime() <= Date.now()) {
        return res.status(400).json({
            success: false,
            message: 'Không thể hủy vé sau khi sự kiện bắt đầu.'
        });
    }

    const eventFilter = {
        _id: event._id,
        sold: {
            $gt: 0
        },
        date: {
            $gt: new Date()
        }
    };

    const increments = {
        sold: -1
    };

    if (event.seatingEnabled) {

        let type = null;

        if (ticket.ticketTypeId) {
            type = event.ticketTypes.id(
                ticket.ticketTypeId
            );
        }

        if (!type) {
            type = event.ticketTypes.find(
                function(item) {
                    return item.name === ticket.tier;
                }
            );
        }

        if (!type) {
            return res.status(409).json({
                success: false,
                message: 'Không xác định được hạng vé.'
            });
        }

        eventFilter.ticketTypes = {
            $elemMatch: {
                _id: type._id,
                sold: {
                    $gt: 0
                }
            }
        };

        increments['ticketTypes.$.sold'] = -1;

    }

    const cancelledAt = new Date();

    const cancelled = await Ticket.findOneAndUpdate({
        _id: ticket._id,
        user: req.user.id,
        status: 'valid'
    }, {
        $set: {
            status: 'cancelled',
            cancelledAt: cancelledAt
        }
    }, {
        new: true
    });

    if (!cancelled) {
        return res.status(409).json({
            success: false,
            message: 'Trạng thái vé đã thay đổi.'
        });
    }

    const result = await Event.updateOne(
        eventFilter, {
            $inc: increments
        }
    );

    if (result.modifiedCount !== 1) {

        await Ticket.updateOne({
            _id: ticket._id,
            status: 'cancelled',
            cancelledAt: cancelledAt
        }, {
            $set: {
                status: 'valid',
                cancelledAt: null
            }
        });

        return res.status(409).json({
            success: false,
            message: 'Không thể cập nhật số lượng vé.'
        });

    }

    return res.json({
        success: true,
        message: 'Hủy vé thành công.',
        ticket: cancelled
    });

};

// ==========================================
// 13. CHECK-IN MA QR
// ==========================================

exports.scan = async function(req, res) {

    const body = req.body || {};

    const code = String(body.code || '').trim();

    if (!code) {
        return res.status(400).json({
            success: false,
            message: 'Vui lòng nhập hoặc quét mã QR.'
        });
    }

    const ticket = await Ticket.findOne({
            code: code
        })
        .populate('event')
        .populate('user', 'name email phone');

    if (!ticket) {
        return res.status(404).json({
            success: false,
            message: 'Mã vé không tồn tại.'
        });
    }

    if (
        ticket.status !== 'valid' ||
        !ticket.event
    ) {

        const message = ticket.status === 'used' ?
            'Vé đã được check-in trước đó.' :
            'Vé không còn hiệu lực.';

        await Log.create({
            ticket: ticket._id,
            staff: req.user.id,
            event: ticket.event ?
                ticket.event._id :
                null,
            action: 'CHECK_IN',
            result: 'failed',
            message: message
        });

        return res.status(409).json({
            success: false,
            message: message
        });

    }

    const checkedAt = new Date();

    const updated = await Ticket.findOneAndUpdate({
        _id: ticket._id,
        status: 'valid'
    }, {
        $set: {
            status: 'used',
            checkedAt: checkedAt,
            checkedBy: req.user.id
        }
    }, {
        new: true
    });

    if (!updated) {
        return res.status(409).json({
            success: false,
            message: 'Vé đã được sử dụng hoặc đã bị hủy.'
        });
    }

    try {

        await Log.create({
            ticket: ticket._id,
            staff: req.user.id,
            event: ticket.event._id,
            action: 'CHECK_IN',
            result: 'success',
            message: 'Check-in thành công.'
        });

    } catch (error) {

        console.error(
            'Không thể ghi nhật ký check-in:',
            error.message
        );

    }

    return res.json({
        success: true,
        message: 'Check-in thành công.',
        code: ticket.code,
        customer: ticket.user ?
            ticket.user.name :
            '',
        customerName: ticket.user ?
            ticket.user.name :
            '',
        event: ticket.event.name,
        eventName: ticket.event.name,
        tier: ticket.tier,
        zone: ticket.zone,
        status: 'used',
        checkedAt: checkedAt,
        ticket: updated
    });

};

// ==========================================
// 14. THONG KE DASHBOARD
// ==========================================

exports.stats = async function(req, res) {

    const results = await Promise.all([

        Event.countDocuments(),

        Ticket.countDocuments({
            status: {
                $in: ['valid', 'used']
            }
        }),

        User.countDocuments({
            role: 'customer'
        }),

        Ticket.countDocuments({
            status: 'used'
        }),

        Ticket.countDocuments({
            status: 'cancelled'
        }),

        Event.find(),

        Ticket.aggregate([{
                $match: {
                    status: {
                        $in: ['valid', 'used']
                    }
                }
            },
            {
                $group: {
                    _id: '$tier',
                    quantity: {
                        $sum: 1
                    },
                    revenue: {
                        $sum: {
                            $ifNull: ['$price', 0]
                        }
                    }
                }
            }
        ])

    ]);

    const totalEvents = results[0];
    const totalTickets = results[1];
    const totalCustomers = results[2];
    const totalUsed = results[3];
    const totalCancelled = results[4];
    const events = results[5];
    const tierStats = results[6];

    const totalRevenue = tierStats.reduce(
        function(total, item) {
            return total + item.revenue;
        },
        0
    );

    const totalCapacity = events.reduce(
        function(total, event) {
            return total + event.capacity;
        },
        0
    );

    const totalSold = events.reduce(
        function(total, event) {
            return total + event.sold;
        },
        0
    );

    const remaining = Math.max(
        0,
        totalCapacity - totalSold
    );

    const occupancy = totalCapacity > 0 ?
        Number(
            (
                totalSold / totalCapacity * 100
            ).toFixed(2)
        ) :
        0;

    const eventStats = events.map(function(event) {

        return {
            id: event._id,
            name: event.name,
            capacity: event.capacity,
            sold: event.sold,
            remaining: Math.max(
                0,
                event.capacity - event.sold
            ),
            status: event.status
        };

    });

    return res.json({
        success: true,
        totalEvents: totalEvents,
        totalTickets: totalTickets,
        totalCustomers: totalCustomers,
        totalUsed: totalUsed,
        totalCancelled: totalCancelled,
        totalRevenue: totalRevenue,
        revenue: totalRevenue,
        totalCapacity: totalCapacity,
        totalSold: totalSold,
        remaining: remaining,
        occupancy: occupancy,
        tierStats: tierStats,
        eventStats: eventStats,
        inventory: {
            totalCapacity: totalCapacity,
            totalSold: totalSold,
            remaining: remaining,
            occupancy: occupancy
        }
    });

};

// ==========================================
// 15. DANH SACH KHACH THAM DU
// ==========================================

exports.guests = async function(req, res) {

    const tickets = await Ticket.find()
        .populate(
            'user',
            'name email phone avatar'
        )
        .populate(
            'event',
            'name date venue category'
        )
        .sort({
            createdAt: -1
        });

    return res.json(tickets);

};

// ==========================================
// 16. LICH SU CHECK-IN
// ==========================================

exports.history = async function(req, res) {

    const logs = await Log.find()
        .populate(
            'ticket',
            'code status tier zone'
        )
        .populate(
            'staff',
            'name email role'
        )
        .populate(
            'event',
            'name date venue'
        )
        .sort({
            at: -1
        });

    return res.json(logs);

};