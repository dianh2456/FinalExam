const mongoose = require('mongoose');

const Schema = mongoose.Schema;
const ObjectId = Schema.Types.ObjectId;

const TICKET_TIERS = [
    'STANDARD',
    'VIP',
    'PREMIUM',
    'THE ONE'
];

// ==========================================
// USER - TAI KHOAN
// ==========================================

const userSchema = new Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    password: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        default: ''
    },

    avatar: {
        type: String,
        default: ''
    },

    role: {
        type: String,
        enum: ['admin', 'staff', 'customer'],
        default: 'customer'
    },

    active: {
        type: Boolean,
        default: true
    },

    lastLogin: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

// ==========================================
// TICKET TYPE - HANG VE
// ==========================================

const ticketTypeSchema = new Schema({

    name: {
        type: String,
        enum: TICKET_TIERS,
        required: true
    },

    zone: {
        type: String,
        required: true
    },

    price: {
        type: Number,
        required: true,
        min: 0
    },

    capacity: {
        type: Number,
        required: true,
        min: 0,
        validate: Number.isInteger
    },

    sold: {
        type: Number,
        default: 0,
        min: 0,
        validate: Number.isInteger
    },

    color: {
        type: String,
        default: '#D5BD85'
    },

    description: {
        type: String,
        default: ''
    },

    benefits: [{
        type: String
    }],

    active: {
        type: Boolean,
        default: true
    }

});

// ==========================================
// EVENT SCHEDULE - LICH TRINH
// ==========================================

const scheduleSchema = new Schema({

    time: {
        type: String,
        required: true
    },

    title: {
        type: String,
        required: true
    },

    description: {
        type: String,
        default: ''
    }

}, {
    _id: false
});

// ==========================================
// EVENT FAQ - CAU HOI THUONG GAP
// ==========================================

const faqSchema = new Schema({

    question: {
        type: String,
        required: true
    },

    answer: {
        type: String,
        required: true
    }

}, {
    _id: false
});

// ==========================================
// EVENT - SU KIEN
// ==========================================

const eventSchema = new Schema({

    name: {
        type: String,
        required: true,
        trim: true
    },

    category: {
        type: String,
        required: true,
        trim: true
    },

    description: {
        type: String,
        default: ''
    },

    fullDescription: {
        type: String,
        default: ''
    },

    tagline: {
        type: String,
        default: ''
    },

    theme: {
        type: String,
        default: ''
    },

    venue: {
        type: String,
        required: true
    },

    venueAddress: {
        type: String,
        default: ''
    },

    date: {
        type: Date,
        required: true
    },

    openingTime: {
        type: String,
        default: ''
    },

    endingTime: {
        type: String,
        default: ''
    },

    duration: {
        type: String,
        default: ''
    },

    organizer: {
        type: String,
        default: 'EVENTPASS X ENTERTAINMENT'
    },

    dressCode: {
        type: String,
        default: ''
    },

    dressColors: [{
        type: String
    }],

    ageLimit: {
        type: String,
        default: 'Theo quy định của sự kiện'
    },

    highlights: [{
        type: String
    }],

    activities: [{
        type: String
    }],

    schedule: {
        type: [scheduleSchema],
        default: []
    },

    rules: [{
        type: String
    }],

    cancellationPolicy: {
        type: String,
        default: 'Khách hàng có thể hủy vé chưa sử dụng trước thời điểm diễn ra sự kiện.'
    },

    paymentPolicy: {
        type: String,
        default: 'Thanh toán giả lập phục vụ học tập, không phát sinh giao dịch thật.'
    },

    faq: {
        type: [faqSchema],
        default: []
    },

    gallery: [{
        type: String
    }],

    tags: [{
        type: String
    }],

    capacity: {
        type: Number,
        required: true,
        min: 1,
        validate: Number.isInteger
    },

    sold: {
        type: Number,
        default: 0,
        min: 0,
        validate: Number.isInteger
    },

    price: {
        type: Number,
        default: 0,
        min: 0
    },

    tier: {
        type: String,
        enum: TICKET_TIERS,
        default: 'STANDARD'
    },

    ticketTypes: {
        type: [ticketTypeSchema],
        default: []
    },

    seatingEnabled: {
        type: Boolean,
        default: false
    },

    status: {
        type: String,
        enum: ['open', 'closed'],
        default: 'open'
    },

    image: {
        type: String,
        default: ''
    },

    song: {
        type: String,
        default: ''
    },

    artist: {
        type: String,
        default: 'G-Dragon'
    },

    featured: {
        type: Boolean,
        default: false
    },

    staff: [{
        type: ObjectId,
        ref: 'User'
    }],

    createdBy: {
        type: ObjectId,
        ref: 'User',
        default: null
    }

}, {
    timestamps: true
});

// ==========================================
// KIEM TRA SO LUONG VE
// ==========================================

eventSchema.pre('validate', function() {

    if (this.sold > this.capacity) {
        this.invalidate(
            'sold',
            'So ve da ban vuot qua suc chua'
        );
    }

    if (!this.seatingEnabled) {
        return;
    }

    const types = this.ticketTypes || [];

    if (types.length === 0) {

        this.invalidate(
            'ticketTypes',
            'Su kien phai co it nhat mot hang ve'
        );

        return;
    }

    const names = new Set();

    let totalCapacity = 0;
    let totalSold = 0;

    for (const item of types) {

        if (names.has(item.name)) {

            this.invalidate(
                'ticketTypes',
                'Hang ve khong duoc trung lap'
            );

        }

        names.add(item.name);

        if (item.sold > item.capacity) {

            this.invalidate(
                'ticketTypes',
                'So ve da ban vuot qua suc chua hang ve'
            );

        }

        totalCapacity += item.capacity;
        totalSold += item.sold;
    }

    if (totalCapacity !== this.capacity) {

        this.invalidate(
            'capacity',
            'Tong suc chua cac hang ve khong hop le'
        );

    }

    if (totalSold !== this.sold) {

        this.invalidate(
            'sold',
            'Tong so ve da ban khong hop le'
        );

    }

});

eventSchema.index({
    date: 1,
    status: 1
});

eventSchema.index({
    category: 1
});

// ==========================================
// TICKET - VE DIEN TU
// ==========================================

const ticketSchema = new Schema({

    event: {
        type: ObjectId,
        ref: 'Event',
        required: true
    },

    user: {
        type: ObjectId,
        ref: 'User',
        required: true
    },

    code: {
        type: String,
        required: true,
        unique: true
    },

    orderCode: {
        type: String,
        default: ''
    },

    ticketTypeId: {
        type: ObjectId,
        default: null
    },

    price: {
        type: Number,
        min: 0,
        default: null
    },

    tier: {
        type: String,
        enum: TICKET_TIERS,
        default: 'STANDARD'
    },

    zone: {
        type: String,
        default: ''
    },

    status: {
        type: String,
        enum: [
            'valid',
            'used',
            'cancelled'
        ],
        default: 'valid'
    },

    checkedAt: {
        type: Date,
        default: null
    },

    checkedBy: {
        type: ObjectId,
        ref: 'User',
        default: null
    },

    cancelledAt: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

ticketSchema.index({
    event: 1,
    status: 1
});

ticketSchema.index({
    user: 1,
    createdAt: -1
});

ticketSchema.index({
    event: 1,
    tier: 1,
    status: 1
});

ticketSchema.index({
    user: 1,
    orderCode: 1
});

// ==========================================
// LOG - LICH SU CHECK-IN
// ==========================================

const logSchema = new Schema({

    ticket: {
        type: ObjectId,
        ref: 'Ticket',
        required: true
    },

    staff: {
        type: ObjectId,
        ref: 'User',
        required: true
    },

    event: {
        type: ObjectId,
        ref: 'Event',
        default: null
    },

    action: {
        type: String,
        default: 'CHECK_IN'
    },

    result: {
        type: String,
        enum: ['success', 'failed'],
        default: 'success'
    },

    message: {
        type: String,
        default: ''
    },

    at: {
        type: Date,
        default: Date.now
    }

}, {
    timestamps: true
});

logSchema.index({
    at: -1
});

// ==========================================
// WAITLIST - DANH SACH CHO
// ==========================================

const waitlistSchema = new Schema({

    event: {
        type: ObjectId,
        ref: 'Event',
        required: true
    },

    user: {
        type: ObjectId,
        ref: 'User',
        required: true
    },

    status: {
        type: String,
        enum: [
            'waiting',
            'notified',
            'booked',
            'cancelled'
        ],
        default: 'waiting'
    },

    notifiedAt: {
        type: Date,
        default: null
    }

}, {
    timestamps: true
});

waitlistSchema.index({

    event: 1,
    user: 1

}, {
    unique: true
});

// ==========================================
// NOTIFICATION - THONG BAO
// ==========================================

const notificationSchema = new Schema({

    user: {
        type: ObjectId,
        ref: 'User',
        required: true
    },

    event: {
        type: ObjectId,
        ref: 'Event',
        default: null
    },

    title: {
        type: String,
        required: true
    },

    message: {
        type: String,
        required: true
    },

    type: {
        type: String,
        enum: [
            'system',
            'ticket',
            'event',
            'checkin',
            'waitlist'
        ],
        default: 'system'
    },

    read: {
        type: Boolean,
        default: false
    }

}, {
    timestamps: true
});

notificationSchema.index({
    user: 1,
    read: 1,
    createdAt: -1
});

// ==========================================
// EXPORT MODELS
// ==========================================

const User = mongoose.model(
    'User',
    userSchema
);

const Event = mongoose.model(
    'Event',
    eventSchema
);

const Ticket = mongoose.model(
    'Ticket',
    ticketSchema
);

const Log = mongoose.model(
    'Log',
    logSchema
);

const Waitlist = mongoose.model(
    'Waitlist',
    waitlistSchema
);

const Notification = mongoose.model(
    'Notification',
    notificationSchema
);

module.exports = {

    User,

    Event,

    Ticket,

    Log,

    Waitlist,

    Notification,

    TICKET_TIERS

};