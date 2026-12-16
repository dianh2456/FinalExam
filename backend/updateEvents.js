const path = require('path');

require('dotenv').config({
    path: path.join(__dirname, '.env')
});

const mongoose = require('mongoose');

const { Event } = require('./models');

// ==========================================
// QUY DINH CHUNG
// ==========================================

const commonRules = [
    'Xuất trình mã QR hợp lệ tại cổng check-in.',
    'Mỗi mã QR chỉ được sử dụng một lần.',
    'Tham dự đúng khu vực ghi trên vé điện tử.',
    'Không mang vật dụng nguy hiểm vào sự kiện.',
    'Không gây ảnh hưởng đến những người tham dự khác.',
    'Tuân thủ hướng dẫn của nhân viên tổ chức.',
    'Có mặt trước giờ khai mạc ít nhất 30 phút.'
];

const commonFAQ = [{
        question: 'Tôi nhận vé bằng cách nào?',
        answer: 'Sau khi đặt vé thành công, vé điện tử và mã QR sẽ xuất hiện trong mục Vé của tôi.'
    },
    {
        question: 'Tôi có thể mua nhiều vé không?',
        answer: 'Bạn có thể mua tối đa 10 vé trong mỗi lần đặt, tùy theo số lượng vé còn lại.'
    },
    {
        question: 'Tôi có thể hủy vé không?',
        answer: 'Bạn có thể hủy vé chưa sử dụng trước thời điểm diễn ra sự kiện.'
    },
    {
        question: 'Có cần in vé điện tử không?',
        answer: 'Không. Bạn chỉ cần xuất trình mã QR trên điện thoại khi check-in.'
    },
    {
        question: 'Thanh toán có mất tiền thật không?',
        answer: 'Không. Đây là hệ thống thanh toán giả lập phục vụ đồ án học tập.'
    },
    {
        question: 'Đây có phải sự kiện chính thức của G-Dragon không?',
        answer: 'Không. Các sự kiện được xây dựng giả lập, lấy cảm hứng từ âm nhạc và phong cách nghệ thuật.'
    }
];

// ==========================================
// NOI DUNG 12 SU KIEN
// ==========================================

const eventDetails = [

    // 01. BREAK THE RULES

    {
        name: 'BREAK THE RULES',

        tagline: 'BREAK THE LIMIT. CREATE YOUR OWN RULES.',

        theme: 'Hip-hop, Rap và văn hóa đường phố',

        description: 'Đại nhạc hội mang tinh thần phá vỡ giới hạn, kết hợp âm nhạc, thời trang và nghệ thuật đường phố.',

        fullDescription: 'BREAK THE RULES là không gian dành cho những người dám khác biệt. Lấy cảm hứng từ tinh thần mạnh mẽ của POWER, chương trình kết hợp Hip-hop, Rap, DJ, thời trang đường phố và nghệ thuật graffiti. Khán giả sẽ được trải nghiệm sân khấu ánh sáng, những màn trình diễn đầy năng lượng và không gian sáng tạo mang dấu ấn cá nhân.',

        openingTime: '16:00',
        endingTime: '22:00',
        duration: '6 giờ',

        dressCode: 'Streetwear đen, đỏ và vàng',

        dressColors: [
            '#0A0A0A',
            '#E32636',
            '#FFD42A'
        ],

        highlights: [
            'Sân khấu LED đa chiều',
            'Trình diễn Hip-hop và Rap',
            'Không gian graffiti nghệ thuật',
            'Trải nghiệm âm thanh sống động',
            'Khu vực chụp ảnh chủ đề POWER'
        ],

        activities: [
            'DJ Opening Session',
            'Hip-hop Performance',
            'Graffiti Experience',
            'Streetwear Showcase',
            'Lighting Show'
        ],

        schedule: [{
                time: '16:00',
                title: 'Mở cổng check-in',
                description: 'Kiểm tra vé điện tử và hướng dẫn vào khu vực.'
            },
            {
                time: '17:00',
                title: 'Graffiti Experience',
                description: 'Tham quan và chụp ảnh nghệ thuật.'
            },
            {
                time: '18:00',
                title: 'DJ Opening Session',
                description: 'Khởi động không khí bằng âm nhạc điện tử.'
            },
            {
                time: '19:00',
                title: 'Main Performance',
                description: 'Trình diễn Hip-hop và Rap.'
            },
            {
                time: '20:30',
                title: 'POWER Lighting Show',
                description: 'Trình diễn ánh sáng và nghệ thuật thị giác.'
            },
            {
                time: '22:00',
                title: 'Bế mạc',
                description: 'Kết thúc chương trình.'
            }
        ],

        gallery: [
            '/images/power.jpg'
        ],

        tags: [
            'POWER',
            'Hip-hop',
            'Graffiti',
            'Streetwear'
        ]
    },

    // 02. NO LABEL

    {
        name: 'NO LABEL',

        tagline: 'NO LABEL. JUST YOURSELF.',

        theme: 'Thời trang và tự do thể hiện cá tính',

        description: 'Không gian thời trang sáng tạo, tôn vinh sự khác biệt và phong cách cá nhân.',

        fullDescription: 'NO LABEL lấy cảm hứng từ tinh thần tự do và màu sắc của TOO BAD. Sự kiện hướng đến việc phá bỏ những khuôn mẫu trong thời trang, khuyến khích mỗi người thể hiện bản thân thông qua trang phục, phụ kiện và nghệ thuật. Không gian được thiết kế trẻ trung với sắc hồng, trắng và bạc chrome.',

        openingTime: '14:00',
        endingTime: '20:00',
        duration: '6 giờ',

        dressCode: 'Hồng, trắng, bạc hoặc phong cách tự do',

        dressColors: [
            '#F19DB5',
            '#F5F3EB',
            '#C0C0C0'
        ],

        highlights: [
            'Sàn diễn thời trang sáng tạo',
            'Triển lãm Streetwear',
            'Không gian nhiếp ảnh thời trang',
            'Workshop thiết kế phụ kiện',
            'Khu vực phối đồ cá nhân'
        ],

        activities: [
            'Fashion Exhibition',
            'Personal Styling',
            'Accessory Workshop',
            'Fashion Runway',
            'Photo Experience'
        ],

        schedule: [{
                time: '14:00',
                title: 'Check-in',
                description: 'Đón khách và giới thiệu không gian.'
            },
            {
                time: '15:00',
                title: 'Fashion Exhibition',
                description: 'Khám phá các bộ trang phục sáng tạo.'
            },
            {
                time: '16:00',
                title: 'Styling Workshop',
                description: 'Trải nghiệm phối đồ và phụ kiện.'
            },
            {
                time: '17:30',
                title: 'NO LABEL Runway',
                description: 'Trình diễn thời trang.'
            },
            {
                time: '19:00',
                title: 'Fashion Photography',
                description: 'Chụp ảnh lưu niệm.'
            },
            {
                time: '20:00',
                title: 'Bế mạc',
                description: 'Kết thúc sự kiện.'
            }
        ],

        gallery: [
            '/images/too-bad.jpg'
        ],

        tags: [
            'TOO BAD',
            'Fashion',
            'Streetwear',
            'Self Expression'
        ]
    },

    // 03. ART IS CHAOS

    {
        name: 'ART IS CHAOS',

        tagline: 'CHAOS IS ANOTHER FORM OF ART.',

        theme: 'Nghệ thuật đương đại và sáng tạo',

        description: 'Triển lãm nghệ thuật kết hợp graffiti, hội họa trừu tượng và nghệ thuật kỹ thuật số.',

        fullDescription: 'ART IS CHAOS là cuộc khám phá mối liên hệ giữa sự hỗn loạn và sáng tạo. Lấy cảm hứng từ COUP D’ETAT, sự kiện sử dụng hai màu chủ đạo đen và đỏ để tạo nên không gian nghệ thuật mạnh mẽ. Người tham dự có thể khám phá các tác phẩm thị giác, nghệ thuật sắp đặt và trực tiếp tham gia hoạt động sáng tạo.',

        openingTime: '13:00',
        endingTime: '19:00',
        duration: '6 giờ',

        dressCode: 'Đen và đỏ nghệ thuật',

        dressColors: [
            '#0A0A0A',
            '#E32636'
        ],

        highlights: [
            'Triển lãm nghệ thuật trừu tượng',
            'Nghệ thuật sắp đặt',
            'Workshop graffiti',
            'Trình diễn Digital Art',
            'Không gian nhiếp ảnh nghệ thuật'
        ],

        activities: [
            'Abstract Art Exhibition',
            'Digital Art Performance',
            'Graffiti Workshop',
            'Creative Photography'
        ],

        schedule: [{
                time: '13:00',
                title: 'Mở cửa triển lãm',
                description: 'Đón khách tham quan.'
            },
            {
                time: '14:00',
                title: 'Abstract Art',
                description: 'Khám phá các tác phẩm trừu tượng.'
            },
            {
                time: '15:30',
                title: 'Graffiti Workshop',
                description: 'Thực hành sáng tạo nghệ thuật.'
            },
            {
                time: '17:00',
                title: 'Digital Art Show',
                description: 'Trình diễn nghệ thuật kỹ thuật số.'
            },
            {
                time: '18:00',
                title: 'Art Talk',
                description: 'Giao lưu về ý tưởng sáng tạo.'
            },
            {
                time: '19:00',
                title: 'Bế mạc',
                description: 'Kết thúc triển lãm.'
            }
        ],

        gallery: [
            '/images/coup-detat.jpg'
        ],

        tags: [
            'COUP D’ETAT',
            'Contemporary Art',
            'Graffiti',
            'Digital Art'
        ]
    },

    // 04. REBEL NIGHT

    {
        name: 'REBEL NIGHT',

        tagline: 'STAY WILD. STAY DIFFERENT.',

        theme: 'Punk Rock và Underground',

        description: 'Đêm nhạc nổi loạn kết hợp Punk Rock, DJ và phong cách thời trang cá tính.',

        fullDescription: 'REBEL NIGHT mang đến không gian âm nhạc Underground lấy cảm hứng từ CROOKED. Chương trình tái hiện tinh thần tự do của văn hóa Punk thông qua âm nhạc mạnh mẽ, trang phục denim, ánh sáng neon và nghệ thuật trình diễn. Đây là nơi người tham dự được thể hiện cá tính mà không bị giới hạn bởi khuôn mẫu.',

        openingTime: '17:00',
        endingTime: '23:00',
        duration: '6 giờ',

        dressCode: 'Da đen, denim và phụ kiện bạc',

        dressColors: [
            '#0A0A0A',
            '#40546D',
            '#C0C0C0'
        ],

        highlights: [
            'Sân khấu Punk Rock',
            'Không gian Underground',
            'Ánh sáng Neon',
            'Trình diễn DJ',
            'Khu vực chụp ảnh Rebel'
        ],

        activities: [
            'Rock Performance',
            'Underground DJ',
            'Punk Fashion',
            'Neon Photography'
        ],

        schedule: [{
                time: '17:00',
                title: 'Check-in',
                description: 'Đón khách tham dự.'
            },
            {
                time: '18:00',
                title: 'Underground DJ',
                description: 'Khởi động đêm nhạc.'
            },
            {
                time: '19:00',
                title: 'Punk Rock Show',
                description: 'Trình diễn âm nhạc Rock.'
            },
            {
                time: '20:30',
                title: 'Rebel Fashion',
                description: 'Trình diễn phong cách Punk.'
            },
            {
                time: '21:30',
                title: 'Final DJ Session',
                description: 'Phiên âm nhạc cuối chương trình.'
            },
            {
                time: '23:00',
                title: 'Bế mạc',
                description: 'Kết thúc đêm nhạc.'
            }
        ],

        gallery: [
            '/images/crooked.jpg'
        ],

        tags: [
            'CROOKED',
            'Punk Rock',
            'Underground',
            'Rebel'
        ]
    },

    // 05. SOLE CULTURE

    {
        name: 'SOLE CULTURE',

        tagline: 'EVERY STEP TELLS A STORY.',

        theme: 'Sneaker và văn hóa Streetwear',

        description: 'Ngày hội sneaker, thời trang đường phố và thiết kế phụ kiện độc đáo.',

        fullDescription: 'SOLE CULTURE lấy cảm hứng từ ONE OF A KIND, tôn vinh những thiết kế độc bản và văn hóa sneaker. Sự kiện kết hợp triển lãm giày, thời trang đường phố, hoạt động thiết kế và giao lưu sáng tạo. Người tham dự có thể khám phá nhiều phong cách phối đồ và tạo dấu ấn riêng thông qua các sản phẩm cá nhân hóa.',

        openingTime: '10:00',
        endingTime: '18:00',
        duration: '8 giờ',

        dressCode: 'Streetwear và sneaker yêu thích',

        dressColors: [
            '#BDA477',
            '#F5F3EB',
            '#0A0A0A'
        ],

        highlights: [
            'Triển lãm sneaker',
            'Workshop thiết kế giày',
            'Streetwear Showcase',
            'Khu vực sáng tạo phụ kiện',
            'Giao lưu cộng đồng thời trang'
        ],

        activities: [
            'Sneaker Exhibition',
            'Custom Sneaker Workshop',
            'Streetwear Styling',
            'Fashion Photography'
        ],

        schedule: [{
                time: '10:00',
                title: 'Mở cửa',
                description: 'Đón khách tham quan.'
            },
            {
                time: '11:00',
                title: 'Sneaker Exhibition',
                description: 'Khám phá các mẫu sneaker.'
            },
            {
                time: '13:00',
                title: 'Custom Workshop',
                description: 'Thiết kế giày theo phong cách riêng.'
            },
            {
                time: '15:00',
                title: 'Streetwear Showcase',
                description: 'Trình diễn thời trang đường phố.'
            },
            {
                time: '16:30',
                title: 'Community Session',
                description: 'Giao lưu và chụp ảnh.'
            },
            {
                time: '18:00',
                title: 'Bế mạc',
                description: 'Kết thúc sự kiện.'
            }
        ],

        gallery: [
            '/images/one-of-a-kind.jpg'
        ],

        tags: [
            'ONE OF A KIND',
            'Sneaker',
            'Streetwear',
            'Fashion'
        ]
    },

    // 06. ZERO LIMIT

    {
        name: 'ZERO LIMIT',

        tagline: 'COLOR OUTSIDE THE LINES.',

        theme: 'EDM, Hip-hop và Pop Art',

        description: 'Lễ hội âm nhạc đa sắc màu với tinh thần sáng tạo không giới hạn.',

        fullDescription: 'ZERO LIMIT là lễ hội lấy cảm hứng từ màu sắc và năng lượng của CRAYON. Chương trình kết hợp EDM, Hip-hop, vũ đạo và nghệ thuật Pop Art. Không gian được thiết kế với nhiều màu sắc nổi bật, mang đến trải nghiệm vui nhộn và khuyến khích người tham dự tự do sáng tạo.',

        openingTime: '15:00',
        endingTime: '22:00',
        duration: '7 giờ',

        dressCode: 'Trang phục đa sắc màu',

        dressColors: [
            '#FFD42A',
            '#E32636',
            '#2454E6',
            '#E987C0',
            '#55B88A'
        ],

        highlights: [
            'Sân khấu EDM',
            'Trình diễn vũ đạo',
            'Không gian Pop Art',
            'Hiệu ứng ánh sáng đa sắc',
            'Khu vực chụp ảnh sáng tạo'
        ],

        activities: [
            'EDM Festival',
            'Dance Performance',
            'Pop Art Experience',
            'Color Photography'
        ],

        schedule: [{
                time: '15:00',
                title: 'Check-in',
                description: 'Đón khách tham dự.'
            },
            {
                time: '16:00',
                title: 'Pop Art Experience',
                description: 'Khám phá không gian sắc màu.'
            },
            {
                time: '17:30',
                title: 'Dance Show',
                description: 'Trình diễn vũ đạo.'
            },
            {
                time: '19:00',
                title: 'EDM Main Stage',
                description: 'Trình diễn âm nhạc điện tử.'
            },
            {
                time: '21:00',
                title: 'Color Lighting Show',
                description: 'Trình diễn ánh sáng đa sắc.'
            },
            {
                time: '22:00',
                title: 'Bế mạc',
                description: 'Kết thúc lễ hội.'
            }
        ],

        gallery: [
            '/images/crayon.jpg'
        ],

        tags: [
            'CRAYON',
            'EDM',
            'Pop Art',
            'Color Festival'
        ]
    },

    // 07. DAISY AFTER DARK

    {
        name: 'DAISY AFTER DARK',

        tagline: 'EVEN IN THE DARK, FLOWERS BLOOM.',

        theme: 'Acoustic, Piano và nghệ thuật cảm xúc',

        description: 'Đêm nhạc nhẹ nhàng trong không gian hoa cúc và ánh sáng ấm áp.',

        fullDescription: 'DAISY AFTER DARK lấy cảm hứng từ cảm xúc sâu lắng của UNTITLED, 2014. Khác với những sân khấu sôi động, sự kiện tập trung vào Piano, Acoustic và những câu chuyện được kể bằng âm nhạc. Không gian hoa cúc, ánh sáng vàng dịu và các hoạt động viết thông điệp tạo nên một trải nghiệm gần gũi, tinh tế.',

        openingTime: '17:00',
        endingTime: '21:30',
        duration: '4 giờ 30 phút',

        dressCode: 'Trắng, kem và vàng nhạt',

        dressColors: [
            '#F5F3EB',
            '#E7D9C3',
            '#E8CB75'
        ],

        highlights: [
            'Biểu diễn Piano',
            'Đêm nhạc Acoustic',
            'Không gian hoa Daisy',
            'Góc viết thông điệp',
            'Ánh sáng vàng ấm'
        ],

        activities: [
            'Piano Session',
            'Acoustic Performance',
            'Daisy Exhibition',
            'Message Writing'
        ],

        schedule: [{
                time: '17:00',
                title: 'Check-in',
                description: 'Đón khách trong không gian hoa.'
            },
            {
                time: '17:30',
                title: 'Daisy Experience',
                description: 'Tham quan và chụp ảnh.'
            },
            {
                time: '18:30',
                title: 'Piano Session',
                description: 'Trình diễn Piano.'
            },
            {
                time: '19:30',
                title: 'Acoustic Night',
                description: 'Thưởng thức âm nhạc nhẹ nhàng.'
            },
            {
                time: '20:45',
                title: 'Message of Daisy',
                description: 'Viết và chia sẻ thông điệp.'
            },
            {
                time: '21:30',
                title: 'Bế mạc',
                description: 'Kết thúc đêm nhạc.'
            }
        ],

        gallery: [
            '/images/untitled.jpg'
        ],

        tags: [
            'UNTITLED 2014',
            'Daisy',
            'Acoustic',
            'Piano'
        ]
    },

    // 08. CHROME SESSION

    {
        name: 'CHROME SESSION',

        tagline: 'THE FUTURE SOUNDS DIFFERENT.',

        theme: 'Âm nhạc điện tử và thời trang tương lai',

        description: 'Trải nghiệm âm nhạc điện tử trong không gian công nghệ và ánh sáng chrome.',

        fullDescription: 'CHROME SESSION lấy cảm hứng từ phong cách tương lai của HEARTBREAKER. Sự kiện kết hợp âm nhạc điện tử, nghệ thuật kỹ thuật số và thời trang Futuristic. Bề mặt ánh bạc, hiệu ứng phản chiếu và thiết kế sân khấu hiện đại tạo nên một không gian trải nghiệm khác biệt.',

        openingTime: '16:00',
        endingTime: '22:00',
        duration: '6 giờ',

        dressCode: 'Bạc chrome, trắng và đen',

        dressColors: [
            '#C0C0C0',
            '#F5F3EB',
            '#0A0A0A'
        ],

        highlights: [
            'Sân khấu Chrome',
            'Âm nhạc điện tử',
            'Nghệ thuật kỹ thuật số',
            'Thời trang Futuristic',
            'Không gian ánh sáng phản chiếu'
        ],

        activities: [
            'Electronic Music',
            'Digital Exhibition',
            'Future Fashion',
            'Chrome Photography'
        ],

        schedule: [{
                time: '16:00',
                title: 'Check-in',
                description: 'Đón khách tham dự.'
            },
            {
                time: '17:00',
                title: 'Chrome Exhibition',
                description: 'Khám phá nghệ thuật kỹ thuật số.'
            },
            {
                time: '18:30',
                title: 'Future Fashion',
                description: 'Trình diễn thời trang tương lai.'
            },
            {
                time: '19:30',
                title: 'Electronic Session',
                description: 'Trình diễn âm nhạc điện tử.'
            },
            {
                time: '21:00',
                title: 'Chrome Visual Show',
                description: 'Trình diễn nghệ thuật ánh sáng.'
            },
            {
                time: '22:00',
                title: 'Bế mạc',
                description: 'Kết thúc chương trình.'
            }
        ],

        gallery: [
            '/images/heartbreaker.jpg'
        ],

        tags: [
            'HEARTBREAKER',
            'Chrome',
            'Electronic',
            'Futuristic'
        ]
    },

    // 09. IVORY GALLERY

    {
        name: 'IVORY GALLERY',

        tagline: 'BEAUTY IN TRANSFORMATION.',

        theme: 'Nghệ thuật thanh lịch và thiên nhiên',

        description: 'Triển lãm nghệ thuật lấy cảm hứng từ thiên nhiên, sự biến đổi và trí tưởng tượng.',

        fullDescription: 'IVORY GALLERY là không gian nghệ thuật tinh tế lấy cảm hứng từ BUTTERFLY. Sự kiện sử dụng màu trắng ngà, beige và vàng champagne để tạo nên cảm giác nhẹ nhàng. Các tác phẩm hội họa, nhiếp ảnh và nghệ thuật sắp đặt kể những câu chuyện về thiên nhiên, sự trưởng thành và vẻ đẹp của quá trình thay đổi.',

        openingTime: '09:00',
        endingTime: '17:00',
        duration: '8 giờ',

        dressCode: 'Trắng ngà, beige và kem',

        dressColors: [
            '#FFFFF0',
            '#D8C6AD',
            '#BDA477'
        ],

        highlights: [
            'Triển lãm hội họa',
            'Nhiếp ảnh nghệ thuật',
            'Nghệ thuật sắp đặt',
            'Workshop sáng tạo',
            'Không gian triển lãm thanh lịch'
        ],

        activities: [
            'Fine Art Exhibition',
            'Photography Gallery',
            'Creative Workshop',
            'Art Discussion'
        ],

        schedule: [{
                time: '09:00',
                title: 'Mở cửa triển lãm',
                description: 'Đón khách tham quan.'
            },
            {
                time: '10:00',
                title: 'Fine Art Gallery',
                description: 'Khám phá các tác phẩm hội họa.'
            },
            {
                time: '12:00',
                title: 'Photography Experience',
                description: 'Tham quan triển lãm nhiếp ảnh.'
            },
            {
                time: '14:00',
                title: 'Creative Workshop',
                description: 'Thực hành sáng tạo nghệ thuật.'
            },
            {
                time: '15:30',
                title: 'Art Discussion',
                description: 'Giao lưu và chia sẻ cảm nhận.'
            },
            {
                time: '17:00',
                title: 'Bế mạc',
                description: 'Kết thúc triển lãm.'
            }
        ],

        gallery: [
            '/images/butterfly.jpg'
        ],

        tags: [
            'BUTTERFLY',
            'Fine Art',
            'Gallery',
            'Ivory'
        ]
    },

    // 10. THE DROP

    {
        name: 'THE DROP',

        tagline: 'LIMITED EDITION. UNLIMITED IDENTITY.',

        theme: 'Luxury Streetwear và thiết kế giới hạn',

        description: 'Sự kiện giới thiệu các bộ sưu tập thời trang và sản phẩm thiết kế phiên bản giới hạn.',

        fullDescription: 'THE DROP lấy cảm hứng từ tinh thần kết nối và cá tính của HOME SWEET HOME. Chương trình được xây dựng như một buổi ra mắt bộ sưu tập thời trang cao cấp giả lập, kết hợp sàn diễn, triển lãm phụ kiện và những thiết kế mang dấu ấn riêng. Người tham dự được khám phá sự giao thoa giữa Luxury Fashion và Streetwear.',

        openingTime: '14:00',
        endingTime: '21:00',
        duration: '7 giờ',

        dressCode: 'Luxury Streetwear',

        dressColors: [
            '#0A0A0A',
            '#BDA477',
            '#F5F3EB'
        ],

        highlights: [
            'Ra mắt bộ sưu tập giả lập',
            'Sàn diễn thời trang',
            'Triển lãm phụ kiện',
            'Không gian Luxury Streetwear',
            'Khu vực chụp ảnh cao cấp'
        ],

        activities: [
            'Collection Showcase',
            'Luxury Fashion Runway',
            'Accessory Exhibition',
            'Editorial Photography'
        ],

        schedule: [{
                time: '14:00',
                title: 'Check-in',
                description: 'Đón khách tham dự.'
            },
            {
                time: '15:00',
                title: 'Collection Preview',
                description: 'Giới thiệu bộ sưu tập.'
            },
            {
                time: '16:30',
                title: 'Accessory Exhibition',
                description: 'Khám phá phụ kiện thiết kế.'
            },
            {
                time: '18:00',
                title: 'THE DROP Runway',
                description: 'Trình diễn thời trang.'
            },
            {
                time: '19:30',
                title: 'Editorial Photography',
                description: 'Trải nghiệm chụp ảnh thời trang.'
            },
            {
                time: '21:00',
                title: 'Bế mạc',
                description: 'Kết thúc sự kiện.'
            }
        ],

        gallery: [
            '/images/home-sweet-home.jpg'
        ],

        tags: [
            'HOME SWEET HOME',
            'Luxury',
            'Fashion',
            'Limited Edition'
        ]
    },

    // 11. GOLDEN HOUR

    {
        name: 'GOLDEN HOUR',

        tagline: 'EVERY MOMENT BECOMES A MEMORY.',

        theme: 'Acoustic, Ballad và hoàng hôn',

        description: 'Đêm nhạc hoàng hôn mang cảm hứng hoài niệm và những khoảnh khắc đẹp trong cuộc sống.',

        fullDescription: 'GOLDEN HOUR lấy cảm hứng từ STILL LIFE của BIGBANG, hướng đến những câu chuyện về thời gian, ký ức và sự trưởng thành. Không gian được thiết kế với ánh vàng champagne, sắc nâu ấm và âm nhạc Acoustic. Đây là trải nghiệm nghệ thuật nhẹ nhàng, nơi người tham dự có thể lưu giữ những khoảnh khắc đáng nhớ.',

        openingTime: '15:30',
        endingTime: '21:00',
        duration: '5 giờ 30 phút',

        dressCode: 'Vàng champagne, nâu và kem',

        dressColors: [
            '#BDA477',
            '#8C674C',
            '#F5F3EB'
        ],

        highlights: [
            'Không gian chủ đề hoàng hôn',
            'Biểu diễn Acoustic',
            'Đêm nhạc Ballad',
            'Nhiếp ảnh nghệ thuật',
            'Không gian lưu giữ ký ức'
        ],

        activities: [
            'Sunset Photography',
            'Acoustic Session',
            'Ballad Performance',
            'Memory Experience'
        ],

        schedule: [{
                time: '15:30',
                title: 'Check-in',
                description: 'Đón khách tham dự.'
            },
            {
                time: '16:30',
                title: 'Golden Photography',
                description: 'Chụp ảnh trong không gian chủ đề hoàng hôn.'
            },
            {
                time: '17:30',
                title: 'Sunset Acoustic',
                description: 'Trình diễn Acoustic.'
            },
            {
                time: '18:30',
                title: 'Still Life Session',
                description: 'Chương trình âm nhạc chủ đề ký ức.'
            },
            {
                time: '20:00',
                title: 'Memory Experience',
                description: 'Chia sẻ và lưu giữ thông điệp.'
            },
            {
                time: '21:00',
                title: 'Bế mạc',
                description: 'Kết thúc đêm nhạc.'
            }
        ],

        gallery: [
            '/images/still-life.jpg'
        ],

        tags: [
            'STILL LIFE',
            'BIGBANG',
            'Acoustic',
            'Golden Hour'
        ]
    },

    // 12. PRIVATE SOUND

    {
        name: 'PRIVATE SOUND',

        tagline: 'EXCLUSIVITY IS AN EXPERIENCE.',

        theme: 'Âm nhạc cao cấp và nghệ thuật thị giác',

        description: 'Không gian thưởng thức âm nhạc cao cấp kết hợp nghệ thuật, công nghệ và phong cách sống.',

        fullDescription: 'PRIVATE SOUND là sự kiện mang tinh thần cao cấp của EVENTPASS X, lấy cảm hứng từ UBERMENSCH. Chương trình tập trung vào chất lượng trải nghiệm âm thanh, nghệ thuật thị giác và thiết kế không gian. Màu đen, bạc chrome và xanh điện tạo nên phong cách hiện đại, sang trọng nhưng vẫn giữ tinh thần khác biệt của LUXE REBEL.',

        openingTime: '18:00',
        endingTime: '23:00',
        duration: '5 giờ',

        dressCode: 'Luxury Black, Chrome và Electric Blue',

        dressColors: [
            '#0A0A0A',
            '#C0C0C0',
            '#2454E6'
        ],

        highlights: [
            'Không gian âm thanh cao cấp',
            'Trình diễn nghệ thuật thị giác',
            'Thiết kế sân khấu hiện đại',
            'Trải nghiệm khu vực THE ONE',
            'Không gian nhiếp ảnh Luxury'
        ],

        activities: [
            'Private Listening Session',
            'Visual Art Performance',
            'Luxury Photography',
            'Premium Music Experience'
        ],

        schedule: [{
                time: '18:00',
                title: 'Private Check-in',
                description: 'Đón khách theo từng khu vực vé.'
            },
            {
                time: '18:30',
                title: 'Welcome Experience',
                description: 'Khám phá không gian sự kiện.'
            },
            {
                time: '19:00',
                title: 'Private Listening Session',
                description: 'Thưởng thức chương trình âm nhạc.'
            },
            {
                time: '20:30',
                title: 'Visual Art Performance',
                description: 'Trình diễn nghệ thuật thị giác.'
            },
            {
                time: '21:30',
                title: 'Final Sound Experience',
                description: 'Phiên âm nhạc cuối chương trình.'
            },
            {
                time: '23:00',
                title: 'Bế mạc',
                description: 'Kết thúc sự kiện.'
            }
        ],

        gallery: [
            '/images/ubermensch.jpg'
        ],

        tags: [
            'UBERMENSCH',
            'Luxury',
            'Private Sound',
            'THE ONE'
        ]
    }

];

// ==========================================
// CAP NHAT DU LIEU
// ==========================================

async function updateEvents() {

    let success = 0;
    let missing = 0;
    let failed = 0;

    try {

        if (!process.env.MONGO_URI) {
            throw new Error(
                'Khong tim thay MONGO_URI trong file .env'
            );
        }

        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log('');
        console.log('========================================');
        console.log(' EVENTPASS X - LUXE REBEL');
        console.log(' EVENT DETAILS UPDATE');
        console.log('========================================');

        console.log(
            'MongoDB connected: ' +
            mongoose.connection.name
        );

        console.log('');

        if (mongoose.connection.name !== 'EventPassX') {
            throw new Error(
                'Database hien tai khong phai EventPassX. Kiem tra file .env.'
            );
        }

        for (const item of eventDetails) {

            try {

                const existingEvent = await Event.findOne({
                    name: item.name
                });

                if (!existingEvent) {

                    console.log(
                        '[NOT FOUND] ' + item.name
                    );

                    missing++;

                    continue;
                }

                const data = {

                    tagline: item.tagline,

                    theme: item.theme,

                    description: item.description,

                    fullDescription: item.fullDescription,

                    openingTime: item.openingTime,

                    endingTime: item.endingTime,

                    duration: item.duration,

                    organizer: 'EVENTPASS X ENTERTAINMENT (Giả lập)',

                    dressCode: item.dressCode,

                    dressColors: item.dressColors,

                    ageLimit: 'Không quy định độ tuổi trong bản demo',

                    highlights: item.highlights,

                    activities: item.activities,

                    schedule: item.schedule,

                    rules: commonRules,

                    cancellationPolicy: 'Khách hàng có thể hủy vé chưa sử dụng trước thời điểm diễn ra sự kiện.',

                    paymentPolicy: 'Thanh toán giả lập phục vụ học tập. Không phát sinh giao dịch hoặc hoàn tiền thật.',

                    faq: commonFAQ,

                    gallery: item.gallery,

                    tags: item.tags

                };

                const updatedEvent =
                    await Event.findOneAndUpdate(

                        {
                            _id: existingEvent._id
                        },

                        {
                            $set: data
                        },

                        {
                            new: true,
                            runValidators: true
                        }

                    );

                if (!updatedEvent) {
                    throw new Error(
                        'Khong the cap nhat su kien'
                    );
                }

                success++;

                console.log(
                    '[SUCCESS] ' + item.name
                );

                console.log(
                    '  Theme: ' + item.theme
                );

                console.log(
                    '  Schedule: ' +
                    item.schedule.length +
                    ' activities'
                );

                console.log(
                    '  Duration: ' + item.duration
                );

                console.log('');

            } catch (error) {

                failed++;

                console.error(
                    '[FAILED] ' + item.name
                );

                console.error(
                    error.message
                );

            }

        }

        console.log('========================================');
        console.log(' UPDATE SUMMARY');
        console.log('========================================');

        console.log(
            'Total events: ' + eventDetails.length
        );

        console.log(
            'Updated: ' + success
        );

        console.log(
            'Not found: ' + missing
        );

        console.log(
            'Failed: ' + failed
        );

        console.log('========================================');

        if (missing === 0 && failed === 0) {

            console.log(
                'ALL EVENTS UPDATED SUCCESSFULLY!'
            );

        } else {

            console.log(
                'PLEASE CHECK THE UPDATE SUMMARY.'
            );

            process.exitCode = 1;

        }

    } catch (error) {

        console.error(
            'ERROR: ' + error.message
        );

        process.exitCode = 1;

    } finally {

        await mongoose.disconnect();

        console.log(
            'MongoDB disconnected.'
        );

    }

}

updateEvents();