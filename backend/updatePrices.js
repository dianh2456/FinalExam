require('dotenv').config();

const mongoose = require('mongoose');
const { Event } = require('./models');

const newPrices = [{
        name: 'BREAK THE RULES',
        price: 5500000,
        tier: 'VIP'
    },
    {
        name: 'NO LABEL',
        price: 4500000,
        tier: 'VIP'
    },
    {
        name: 'ART IS CHAOS',
        price: 6800000,
        tier: 'PREMIUM'
    },
    {
        name: 'REBEL NIGHT',
        price: 2500000,
        tier: 'STANDARD'
    },
    {
        name: 'SOLE CULTURE',
        price: 4200000,
        tier: 'VIP'
    },
    {
        name: 'ZERO LIMIT',
        price: 7500000,
        tier: 'PREMIUM'
    },
    {
        name: 'DAISY AFTER DARK',
        price: 2800000,
        tier: 'STANDARD'
    },
    {
        name: 'CHROME SESSION',
        price: 5200000,
        tier: 'VIP'
    },
    {
        name: 'IVORY GALLERY',
        price: 6500000,
        tier: 'PREMIUM'
    },
    {
        name: 'THE DROP',
        price: 9800000,
        tier: 'THE ONE'
    },
    {
        name: 'GOLDEN HOUR',
        price: 4800000,
        tier: 'VIP'
    },
    {
        name: 'PRIVATE SOUND',
        price: 12500000,
        tier: 'THE ONE'
    }
];

function formatMoney(price) {
    return new Intl.NumberFormat('vi-VN', {
        style: 'currency',
        currency: 'VND'
    }).format(price);
}

async function updatePrices() {
    try {
        if (!process.env.MONGO_URI) {
            throw new Error('Chưa cấu hình MONGO_URI trong file .env');
        }

        await mongoose.connect(process.env.MONGO_URI);

        console.log('====================================');
        console.log(' EVENTPASS X - LUXE REBEL');
        console.log(' PREMIUM CONCERT TICKET PRICING');
        console.log('====================================');

        console.log('Kết nối MongoDB thành công!');

        let updated = 0;

        for (const item of newPrices) {
            const event = await Event.findOneAndUpdate({
                name: item.name
            }, {
                $set: {
                    price: item.price,
                    tier: item.tier
                }
            }, {
                new: true,
                runValidators: true
            });

            if (event) {
                updated++;

                console.log(
                    'THÀNH CÔNG: ' +
                    event.name +
                    ' | ' +
                    event.tier +
                    ' | ' +
                    formatMoney(event.price)
                );
            } else {
                console.log(
                    'Không tìm thấy: ' + item.name
                );
            }
        }

        console.log('====================================');
        console.log(
            'Đã cập nhật ' +
            updated +
            '/' +
            newPrices.length +
            ' sự kiện.'
        );
        console.log('====================================');

    } catch (error) {
        console.error(
            'Lỗi cập nhật giá vé:',
            error.message
        );

        process.exitCode = 1;

    } finally {
        await mongoose.disconnect();
    }
}

updatePrices();