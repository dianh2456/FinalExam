require('dotenv').config();

const mongoose = require('mongoose');

const {
    Event,
    Ticket
} = require('./models');

// ========================================
// CAU HINH HANG VE
// ========================================

const TICKET_CONFIG = [{
        name: 'STANDARD',
        zone: 'Khu vực phổ thông',
        price: 1800000,
        ratio: 0.4,
        color: '#465e50',
        description: 'Trải nghiệm âm nhạc đầy cảm xúc',
        benefits: [
            'Vé điện tử QR',
            'Khu vực phổ thông',
            'Tham gia toàn bộ chương trình'
        ]
    },
    {
        name: 'VIP',
        zone: 'Khu vực ưu tiên',
        price: 3500000,
        ratio: 0.3,
        color: '#9cacc1',
        description: 'Trải nghiệm concert với vị trí ưu tiên',
        benefits: [
            'Vé điện tử QR',
            'Vị trí quan sát ưu tiên',
            'Quà lưu niệm',
            'Check-in ưu tiên'
        ]
    },
    {
        name: 'PREMIUM',
        zone: 'Khu vực gần sân khấu',
        price: 6500000,
        ratio: 0.2,
        color: '#c9a653',
        description: 'Trải nghiệm âm nhạc cao cấp',
        benefits: [
            'Vé điện tử QR',
            'Vị trí gần sân khấu',
            'Lối vào ưu tiên',
            'Bộ quà lưu niệm cao cấp'
        ]
    },
    {
        name: 'THE ONE',
        zone: 'Khu vực đặc biệt sát sân khấu',
        price: 12500000,
        ratio: 0.1,
        color: '#b53b49',
        description: 'Trải nghiệm độc quyền LUXE REBEL',
        benefits: [
            'Vé điện tử QR',
            'Khu vực sát sân khấu',
            'Lối vào riêng',
            'Bộ quà đặc biệt',
            'Trải nghiệm độc quyền giả lập'
        ]
    }
];

// ========================================
// DINH DANG TIEN
// ========================================

function money(value) {
    return Number(value).toLocaleString('vi-VN') + ' đ';
}

// ========================================
// NANG CAP SU KIEN
// ========================================

async function upgradeTickets() {

    const uri =
        process.env.MONGO_URI ||
        process.env.MONGODB_URI;

    const apply = process.argv.includes('--apply');

    if (!uri) {
        throw new Error(
            'Không tìm thấy MONGO_URI hoặc MONGODB_URI trong file .env'
        );
    }

    await mongoose.connect(uri);

    console.log('');
    console.log('========================================');
    console.log(' EVENTPASS X - LUXE REBEL');
    console.log(' UPGRADE TICKET SYSTEM');
    console.log('========================================');
    console.log('MongoDB Connected');
    console.log('Database:', mongoose.connection.name);
    console.log(
        'Chế độ:',
        apply ? 'CẬP NHẬT' : 'KIỂM TRA TRƯỚC'
    );
    console.log('');

    const events = await Event.find()
        .sort({ name: 1 });

    let success = 0;
    let skipped = 0;
    let failed = 0;

    console.log(
        'Tổng số sự kiện:',
        events.length
    );

    for (const event of events) {

        console.log('');
        console.log('----------------------------------------');
        console.log('SỰ KIỆN:', event.name);
        console.log('----------------------------------------');

        try {

            // Khong nang cap lai su kien da co hang ve

            if (
                event.seatingEnabled ||
                event.ticketTypes.length > 0
            ) {
                console.log('Bỏ qua: Đã có cấu hình hạng vé');

                skipped++;
                continue;
            }

            const capacity = Number(event.capacity);

            if (!Number.isSafeInteger(capacity) ||
                capacity < 1
            ) {
                throw new Error(
                    'Sức chứa sự kiện không hợp lệ'
                );
            }

            // Doc cac ve hien tai chua bi huy

            const oldTickets = await Ticket.find({
                event: event._id,
                status: {
                    $ne: 'cancelled'
                }
            }).lean();

            const soldByTier = {
                STANDARD: 0,
                VIP: 0,
                PREMIUM: 0,
                'THE ONE': 0
            };

            for (const ticket of oldTickets) {

                const tier = ticket.tier || event.tier;

                if (!Object.prototype.hasOwnProperty.call(
                        soldByTier,
                        tier
                    )) {
                    throw new Error(
                        'Phát hiện vé có hạng không hợp lệ'
                    );
                }

                soldByTier[tier]++;
            }

            const totalSold = oldTickets.length;

            if (totalSold > capacity) {
                throw new Error(
                    'Số vé hiện tại vượt quá sức chứa'
                );
            }

            if (totalSold !== event.sold) {
                throw new Error(
                    'Số vé trong MongoDB không khớp bộ đếm sold'
                );
            }

            // Phan bo so ve con lai
            // Bao dam giu nguyen cac ve da mua

            const available = capacity - totalSold;

            let remaining = available;

            const ticketTypes = TICKET_CONFIG.map(
                function(item, index) {

                    let extraCapacity;

                    if (
                        index === TICKET_CONFIG.length - 1
                    ) {
                        extraCapacity = remaining;
                    } else {
                        extraCapacity = Math.floor(
                            available * item.ratio
                        );
                    }

                    remaining -= extraCapacity;

                    const sold = soldByTier[item.name];

                    return {
                        name: item.name,
                        zone: item.zone,
                        price: item.price,
                        capacity: sold + extraCapacity,
                        sold: sold,
                        color: item.color,
                        description: item.description,
                        benefits: item.benefits,
                        active: true
                    };
                }
            );

            // Bao ve gia ve cu neu chua luu gia rieng

            const legacyFilter = {
                event: event._id,
                price: null
            };

            const legacyCount = await Ticket.countDocuments(
                legacyFilter
            );

            // Khong tu suy doan gia cua ve cu

            if (legacyCount > 0) {
                throw new Error(
                    'Có ' + legacyCount +
                    ' vé cũ chưa lưu giá. Cần kiểm tra giá trước khi nâng cấp'
                );
            }

            const activeTypes = ticketTypes.filter(
                function(item) {
                    return item.capacity > item.sold;
                }
            );

            const firstType = activeTypes.length > 0 ?
                activeTypes[0] :
                ticketTypes[0];

            const originalUpdatedAt = event.updatedAt;
            const originalSold = event.sold;

            event.ticketTypes = ticketTypes;
            event.seatingEnabled = true;
            event.price = firstType.price;
            event.tier = firstType.name;

            await event.validate();

            if (apply) {

                const filter = {
                    _id: event._id,
                    sold: originalSold,
                    seatingEnabled: {
                        $ne: true
                    }
                };

                if (originalUpdatedAt) {
                    filter.updatedAt = originalUpdatedAt;
                }

                const updated = await Event.findOneAndUpdate(
                    filter, {
                        $set: {
                            ticketTypes: event.ticketTypes.map(
                                function(item) {
                                    return item.toObject();
                                }
                            ),
                            seatingEnabled: true,
                            price: event.price,
                            tier: event.tier
                        }
                    }, {
                        new: true,
                        runValidators: true
                    }
                );

                if (!updated) {
                    throw new Error(
                        'Dữ liệu vừa thay đổi. Vui lòng kiểm tra lại'
                    );
                }
            }

            console.log(
                'Sức chứa:',
                capacity
            );

            console.log(
                'Vé đã bán:',
                totalSold
            );

            console.log(
                'Vé còn lại:',
                available
            );

            console.log('');

            for (const item of event.ticketTypes) {

                console.log(
                    item.name +
                    ' | ' +
                    money(item.price) +
                    ' | Tổng: ' +
                    item.capacity +
                    ' | Đã bán: ' +
                    item.sold +
                    ' | Còn: ' +
                    (item.capacity - item.sold)
                );
            }

            console.log('');

            console.log(
                apply ?
                'NÂNG CẤP THÀNH CÔNG' :
                'ĐỦ ĐIỀU KIỆN NÂNG CẤP'
            );

            success++;

        } catch (error) {

            console.error(
                'LỖI:',
                error.message
            );

            failed++;
        }
    }

    console.log('');
    console.log('========================================');
    console.log(' KET QUA');
    console.log('========================================');

    console.log(
        apply ? 'Thành công:' : 'Đủ điều kiện:',
        success
    );

    console.log('Bỏ qua:', skipped);
    console.log('Thất bại:', failed);
    console.log('Tổng sự kiện:', events.length);

    console.log('========================================');

    if (failed > 0) {
        process.exitCode = 1;
    }

    if (!apply) {
        console.log('');
        console.log(
            'Chưa thay đổi dữ liệu MongoDB.'
        );
        console.log(
            'Dùng node upgrade-tickets.js --apply để cập nhật.'
        );
    }
}

// ========================================
// CHAY CHUONG TRINH
// ========================================

async function main() {

    try {

        await upgradeTickets();

    } catch (error) {

        console.error(
            'UPGRADE ERROR:',
            error.message
        );

        process.exitCode = 1;

    } finally {

        await mongoose.disconnect();

        console.log('');
        console.log('MongoDB Disconnected');
    }
}

main();