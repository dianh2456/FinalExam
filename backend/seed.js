require('dotenv').config();

const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const { User, Event } = require('./models');

async function seed() {
    if (!process.env.MONGO_URI) {
        throw new Error('Chưa cấu hình MONGO_URI');
    }

    if (!process.env.ADMIN_PASSWORD ||
        process.env.ADMIN_PASSWORD.length < 8) {
        throw new Error('ADMIN_PASSWORD tối thiểu 8 ký tự');
    }

    await mongoose.connect(process.env.MONGO_URI);

    try {
        const password = await bcrypt.hash(
            process.env.ADMIN_PASSWORD, 10
        );

        for (const role of['admin', 'staff']) {
            await User.updateOne({ email: role + '@eventpass.local' }, {
                $setOnInsert: {
                    name: 'EVENTPASS X ' + role.toUpperCase(),
                    password: password,
                    role: role
                }
            }, { upsert: true });
        }

        const events = [
            ['BREAK THE RULES', 'Âm nhạc', 'Đêm nhạc phá bỏ mọi giới hạn.'],
            ['NO LABEL', 'Thời trang', 'Không gian thời trang độc lập.'],
            ['ART IS CHAOS', 'Nghệ thuật', 'Triển lãm nghệ thuật đương đại.'],
            ['REBEL NIGHT', 'Âm nhạc', 'Đêm nhạc underground.'],
            ['SOLE CULTURE', 'Thời trang', 'Ngày hội sneaker và streetwear.'],
            ['ZERO LIMIT', 'Âm nhạc', 'Trải nghiệm âm nhạc không giới hạn.'],
            ['DAISY AFTER DARK', 'Nghệ thuật', 'Nghệ thuật ánh sáng và hoa cúc.'],
            ['CHROME SESSION', 'Âm nhạc', 'Âm nhạc điện tử hiện đại.'],
            ['IVORY GALLERY', 'Nghệ thuật', 'Triển lãm nghệ thuật tối giản.'],
            ['THE DROP', 'Thời trang', 'Bộ sưu tập thời trang giới hạn.'],
            ['GOLDEN HOUR', 'Âm nhạc', 'Âm nhạc trong không gian hoàng hôn.'],
            ['PRIVATE SOUND', 'Âm nhạc', 'Buổi biểu diễn độc quyền.']
        ];

        for (let i = 0; i < events.length; i++) {
            await Event.updateOne({ name: events[i][0] }, {
                $setOnInsert: {
                    category: events[i][1],
                    description: events[i][2],
                    venue: 'Nha Trang, Khánh Hòa',
                    date: new Date(
                        Date.now() + (i + 7) * 86400000
                    ),
                    capacity: 100 + i * 10,
                    price: 99000 + i * 20000,
                    sold: 0,
                    tier: ['STANDARD', 'VIP', 'PREMIUM'][i % 3],
                    status: 'open'
                }
            }, { upsert: true });

            console.log('EVENT:', events[i][0]);
        }

        console.log('==============================');
        console.log('EVENTPASS X - LUXE REBEL');
        console.log('Tạo dữ liệu mẫu thành công');
        console.log('Admin: admin@eventpass.local');
        console.log('Staff: staff@eventpass.local');
        console.log('==============================');
    } finally {
        await mongoose.disconnect();
    }
}

seed().catch(function(error) {
    console.error(error.message);
    process.exit(1);
});