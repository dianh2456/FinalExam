(function() {

        'use strict';

        const $ = function(id) {
            return document.getElementById(id);
        };

        let user = null;
        let events = [];
        let tickets = [];
        let ticketGroups = [];
        let selectedEvent = null;
        let selectedType = null;
        let quantity = 1;
        let booking = false;
        let toastTimer = null;

        const songImages = {
            'BREAK THE RULES': ['power.jpg', 'POWER'],
            'NO LABEL': ['too-bad.jpg', 'TOO BAD'],
            'ART IS CHAOS': ['coup-detat.jpg', "COUP D'ETAT"],
            'REBEL NIGHT': ['crooked.jpg', 'CROOKED'],
            'SOLE CULTURE': ['one-of-a-kind.jpg', 'ONE OF A KIND'],
            'ZERO LIMIT': ['crayon.jpg', 'CRAYON'],
            'DAISY AFTER DARK': ['untitled.jpg', 'UNTITLED, 2014'],
            'CHROME SESSION': ['heartbreaker.jpg', 'HEARTBREAKER'],
            'IVORY GALLERY': ['butterfly.jpg', 'BUTTERFLY'],
            'THE DROP': ['home-sweet-home.jpg', 'HOME SWEET HOME'],
            'GOLDEN HOUR': ['still-life.jpg', 'STILL LIFE'],
            'PRIVATE SOUND': ['ubermensch.jpg', 'UBERMENSCH']
        };

        const tierColors = {
            'STANDARD': '#465e50',
            'VIP': '#9cacc1',
            'PREMIUM': '#c9a653',
            'THE ONE': '#b53b49'
        };

        const tierIcons = {
            'STANDARD': 'ticket',
            'VIP': 'star',
            'PREMIUM': 'gem',
            'THE ONE': 'crown'
        };

        // ==========================================
        // HAM HO TRO
        // ==========================================

        function icons() {
            if (window.lucide) {
                window.lucide.createIcons();
            }
        }

        function icon(name) {
            return '<i data-lucide="' + name + '"></i>';
        }

        function escapeHTML(value) {

            if (value === null || value === undefined) {
                return '';
            }

            return String(value)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;')
                .replace(/'/g, '&#39;');
        }

        function money(value) {

            if (value === null || value === undefined) {
                return 'Chưa xác định';
            }

            return Number(value).toLocaleString('vi-VN') + ' đ';
        }

        function formatDate(value) {

            if (!value) {
                return 'Chưa cập nhật';
            }

            const date = new Date(value);

            if (isNaN(date.getTime())) {
                return 'Chưa cập nhật';
            }

            return date.toLocaleString('vi-VN', {
                timeZone: 'Asia/Ho_Chi_Minh',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric',
                hour: '2-digit',
                minute: '2-digit'
            });
        }

        function dateOnly(value) {

            const date = new Date(value);

            if (isNaN(date.getTime())) {
                return 'Chưa cập nhật';
            }

            return date.toLocaleDateString('vi-VN', {
                timeZone: 'Asia/Ho_Chi_Minh',
                day: '2-digit',
                month: '2-digit',
                year: 'numeric'
            });
        }

        function setText(id, value) {

            const element = $(id);

            if (element) {
                element.textContent = value;
            }
        }

        function bind(id, event, handler) {

            const element = $(id);

            if (element) {
                element.addEventListener(event, handler);
            }
        }

        function safeImage(value) {

            const image = String(value || '');

            if (/^\/images\/[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp)$/i.test(image)) {
                return image;
            }

            if (/^[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp)$/i.test(image)) {
                return '/images/' + image;
            }

            return '/images/power.jpg';
        }

        function safeColor(value) {

            return /^#[0-9a-fA-F]{6}$/.test(value) ?
                value :
                '#BDA477';
        }

        function poster(event) {

            const item = songImages[event.name];

            if (item) {
                return '/images/' + item[0];
            }

            return safeImage(event.image);
        }

        function song(event) {

            const item = songImages[event.name];

            return event.song || (item ? item[1] : 'LUXE REBEL');
        }

        function remaining(event) {

            return Math.max(
                0,
                Number(event.capacity || 0) -
                Number(event.sold || 0)
            );
        }

        function typeRemaining(type) {

            return Math.max(
                0,
                Number(type.capacity || 0) -
                Number(type.sold || 0)
            );
        }

        function getTypes(event) {

            if (
                event.seatingEnabled &&
                Array.isArray(event.ticketTypes) &&
                event.ticketTypes.length
            ) {
                return event.ticketTypes;
            }

            return [{
                name: event.tier || 'STANDARD',
                zone: 'Khu vực sự kiện',
                price: event.price,
                capacity: event.capacity,
                sold: event.sold,
                active: true,
                benefits: ['Vé điện tử QR', 'Tham dự sự kiện']
            }];
        }

        function available(event) {

            return event.status === 'open' &&
                new Date(event.date).getTime() > Date.now() &&
                remaining(event) > 0 &&
                getTypes(event).some(function(type) {
                    return type.active !== false &&
                        typeRemaining(type) > 0;
                });
        }

        function minPrice(event) {

            const types = getTypes(event).filter(function(type) {
                return type.active !== false &&
                    typeRemaining(type) > 0;
            });

            return types.length ?
                Math.min(...types.map(function(type) {
                    return Number(type.price);
                })) :
                event.price;
        }

        function statusText(event) {

            if (new Date(event.date).getTime() <= Date.now()) {
                return 'Đã đến giờ tổ chức';
            }

            if (event.status !== 'open') {
                return 'Ngừng mở bán';
            }

            if (!available(event)) {
                return 'Hết vé khả dụng';
            }

            return 'Đang mở bán';
        }

        function toast(message, error) {

            const element = $('toast');

            if (!element) {
                alert(message);
                return;
            }

            clearTimeout(toastTimer);

            element.textContent = message;
            element.className = 'toast ' +
                (error ? 'error' : 'success');

            element.hidden = false;

            toastTimer = setTimeout(function() {
                element.hidden = true;
            }, 3500);
        }

        // ==========================================
        // API VA TAI KHOAN
        // ==========================================

        function logout() {

            sessionStorage.removeItem('eventpassUser');

            window.location.replace('/');
        }

        async function api(path, options) {

            options = options || {};

            const headers = {
                'Content-Type': 'application/json'
            };

            if (user && user.token) {
                headers.Authorization = 'Bearer ' + user.token;
            }

            const config = {
                method: options.method || 'GET',
                headers: headers,
                cache: 'no-store'
            };

            if (options.body !== undefined) {
                config.body = JSON.stringify(options.body);
            }

            const response = await fetch('/api' + path, config);

            let data;

            try {
                data = await response.json();
            } catch (error) {
                throw new Error('Máy chủ trả về dữ liệu không hợp lệ.');
            }

            if (response.status === 401) {

                logout();

                throw new Error('Phiên đăng nhập đã hết hạn.');
            }

            if (!response.ok) {
                throw new Error(
                    data.message || 'Không thể thực hiện yêu cầu.'
                );
            }

            return data;
        }

        // ==========================================
        // MODAL
        // ==========================================

        function openModal(html) {

            $('detailContent').innerHTML = html;
            $('detailModal').hidden = false;

            document.body.style.overflow = 'hidden';

            const modalCard = $('detailModal')
                .querySelector('.modal-card');

            if (modalCard) {
                modalCard.scrollTop = 0;
            }

            icons();
        }

        function closeModal(force) {

            if (booking && force !== true) {
                return;
            }

            $('detailModal').hidden = true;

            document.body.style.overflow = '';

            selectedEvent = null;
            selectedType = null;
            quantity = 1;
        }

        // ==========================================
        // CHUYEN TRANG
        // ==========================================

        function showPage(page) {

            if (booking) {
                return;
            }

            closeModal(true);

            document.querySelectorAll('.page').forEach(function(item) {

                const active =
                    item.id === page ||
                    item.id === page + 'Page' ||
                    item.dataset.page === page;

                item.hidden = !active;

                item.classList.toggle('active', active);
            });

            document.querySelectorAll('[data-page]').forEach(function(item) {

                if (item.tagName === 'BUTTON' || item.tagName === 'A') {
                    item.classList.toggle(
                        'active',
                        item.dataset.page === page
                    );
                }
            });

            window.scrollTo(0, 0);

            if (page === 'home') {
                loadEvents();
            }

            if (page === 'tickets') {
                loadTickets();
            }

            icons();
        }

        // ==========================================
        // DANH SACH SU KIEN
        // ==========================================

        function eventCard(event) {

            const percent = event.capacity ?
                Math.min(100, event.sold / event.capacity * 100) :
                0;

            const canBook = available(event);

            return `
            <article class="event-card">

                <div class="poster">

                    <img
                        src="${escapeHTML(poster(event))}"
                        alt="${escapeHTML(event.name)}"
                        loading="lazy"
                    >

                    <div class="poster-overlay"></div>

                    <span class="poster-status status">
                        ${escapeHTML(statusText(event))}
                    </span>

                    <div class="poster-song">
                        ${escapeHTML(song(event))}
                    </div>

                </div>

                <div class="event-body">

                    <div class="event-tags">

                        <span class="tier">
                            ${event.seatingEnabled
                                ? '4 HẠNG VÉ'
                                : escapeHTML(event.tier)}
                        </span>

                        <span class="badge">
                            ${escapeHTML(event.category)}
                        </span>

                    </div>

                    <h3>${escapeHTML(event.name)}</h3>

                    <p class="event-tagline">
                        ${escapeHTML(event.tagline || '')}
                    </p>

                    <div class="event-meta">
                        ${icon('map-pin')}
                        ${escapeHTML(event.venue)}
                    </div>

                    <div class="event-meta">
                        ${icon('calendar-days')}
                        ${escapeHTML(dateOnly(event.date))}
                    </div>

                    <div class="event-meta">
                        ${icon('clock')}
                        ${escapeHTML(event.openingTime || 'Xem chi tiết')}
                        ${event.endingTime
                            ? ' - ' + escapeHTML(event.endingTime)
                            : ''}
                    </div>

                    <p class="event-description">
                        ${escapeHTML(event.description)}
                    </p>

                    <div class="ticket-progress">

                        <div>
                            Đã bán ${event.sold || 0}/${event.capacity}
                        </div>

                        <progress
                            value="${percent}"
                            max="100"
                            style="width:100%;accent-color:#BDA477"
                        ></progress>

                    </div>

                    <small>Giá vé từ</small>

                    <div class="price">
                        ${money(minPrice(event))}
                    </div>

                    <div class="event-actions">

                        <button
                            class="secondary"
                            data-detail="${event._id}"
                        >
                            ${icon('info')}
                            Chi tiết
                        </button>

                        <button
                            class="primary"
                            data-book="${event._id}"
                            ${canBook ? '' : 'disabled'}
                        >
                            ${icon('ticket')}
                            Đặt vé
                        </button>

                    </div>

                </div>

            </article>
        `;
        }

        async function loadEvents() {

            try {

                const data = await api('/events');

                events = Array.isArray(data) ?
                    data :
                    data.events || [];

                renderEvents();

            } catch (error) {

                toast(error.message, true);

            }
        }

        function renderEvents() {

            const search = $('search') ?
                $('search').value.trim().toLowerCase() :
                '';

            const category = $('category') ?
                $('category').value :
                '';

            const sort = $('sort') ?
                $('sort').value :
                '';

            const result = events.filter(function(event) {

                const text = [
                    event.name,
                    event.category,
                    event.description,
                    event.theme,
                    event.venue
                ].join(' ').toLowerCase();

                const matchCategory = !category ||
                    category === 'all' ||
                    event.category === category;

                return text.includes(search) && matchCategory;
            });

            result.sort(function(a, b) {

                if (sort === 'price-asc' || sort === 'priceAsc') {
                    return minPrice(a) - minPrice(b);
                }

                if (sort === 'price-desc' || sort === 'priceDesc') {
                    return minPrice(b) - minPrice(a);
                }

                return new Date(a.date) - new Date(b.date);
            });

            $('eventList').innerHTML = result.length ?
                result.map(eventCard).join('') :
                '<div class="empty-state">Không tìm thấy sự kiện phù hợp.</div>';

            icons();
        }

        // ==========================================
        // THONG TIN CHI TIET SU KIEN
        // ==========================================

        function infoList(items, iconName) {

            if (!Array.isArray(items) || !items.length) {
                return '<p>Thông tin đang được cập nhật.</p>';
            }

            return items.map(function(item) {

                return `
                <div class="detail-list-item">
                    ${icon(iconName)}
                    <span>${escapeHTML(item)}</span>
                </div>
            `;

            }).join('');
        }

        function renderSchedule(event) {

            const schedule = event.schedule || [];

            if (!schedule.length) {
                return '<p>Lịch trình đang được cập nhật.</p>';
            }

            return schedule.map(function(item) {

                return `
                <div class="timeline-item">

                    <div class="timeline-time">
                        ${escapeHTML(item.time)}
                    </div>

                    <div class="timeline-dot"></div>

                    <div class="timeline-content">

                        <h4>${escapeHTML(item.title)}</h4>

                        <p>
                            ${escapeHTML(item.description)}
                        </p>

                    </div>

                </div>
            `;

            }).join('');
        }

        function renderDressCode(event) {

            const colors = event.dressColors || [];

            return `
            <div class="dress-code-box">

                <div class="dress-code-icon">
                    ${icon('shirt')}
                </div>

                <div>

                    <h3>Dress code</h3>

                    <p>
                        ${escapeHTML(
                            event.dressCode ||
                            'Trang phục tự do'
                        )}
                    </p>

                    <div class="dress-colors">

                        ${colors.map(function (color) {

                            return `
                                <span
                                    class="dress-color"
                                    style="
                                        display:inline-block;
                                        width:35px;
                                        height:35px;
                                        border-radius:50%;
                                        border:1px solid #aaa;
                                        background:${safeColor(color)};
                                    "
                                    title="${escapeHTML(color)}"
                                ></span>
                            `;

                        }).join('')}

                    </div>

                </div>

            </div>
        `;
    }

    function renderFAQ(event) {

        const items = event.faq || [];

        if (!items.length) {
            return '<p>Thông tin đang được cập nhật.</p>';
        }

        return items.map(function (item) {

            return `
                <details class="faq-item">

                    <summary>
                        ${escapeHTML(item.question)}
                    </summary>

                    <p>
                        ${escapeHTML(item.answer)}
                    </p>

                </details>
            `;

        }).join('');
    }

    function renderEventInformation(event) {

        return `

            <div class="event-detail-page">

                <div class="detail-hero">

                    <img
                        src="${escapeHTML(poster(event))}"
                        alt="${escapeHTML(event.name)}"
                    >

                    <div class="detail-hero-overlay"></div>

                    <div class="detail-hero-content">

                        <span class="eyebrow">
                            EVENTPASS X — LUXE REBEL
                        </span>

                        <h1>${escapeHTML(event.name)}</h1>

                        <p>
                            ${escapeHTML(event.tagline || '')}
                        </p>

                        <div class="event-tags">

                            <span class="tier">
                                ${escapeHTML(event.category)}
                            </span>

                            <span class="badge">
                                ${escapeHTML(statusText(event))}
                            </span>

                        </div>

                    </div>

                </div>

                <div class="detail-navigation">

                    <button
                        class="secondary"
                        data-scroll-detail="detailOverview"
                    >
                        ${icon('info')}
                        Giới thiệu
                    </button>

                    <button
                        class="secondary"
                        data-scroll-detail="detailSchedule"
                    >
                        ${icon('calendar-days')}
                        Lịch trình
                    </button>

                    <button
                        class="secondary"
                        data-scroll-detail="detailExperience"
                    >
                        ${icon('sparkles')}
                        Trải nghiệm
                    </button>

                    <button
                        class="secondary"
                        data-scroll-detail="detailRules"
                    >
                        ${icon('shield-check')}
                        Quy định
                    </button>

                </div>

                <div class="detail-main-grid">

                    <div class="detail-main-content">

                        <section
                            class="detail-section"
                            id="detailOverview"
                        >

                            <span class="eyebrow">
                                THE EXPERIENCE
                            </span>

                            <h2>Giới thiệu sự kiện</h2>

                            <h3>
                                ${escapeHTML(event.theme || '')}
                            </h3>

                            <p>
                                ${escapeHTML(
                                    event.fullDescription ||
                                    event.description
                                )}
                            </p>

                            <div class="detail-tags">

                                ${(event.tags || []).map(function (tag) {

                                    return `
                                        <span class="badge">
                                            #${escapeHTML(tag)}
                                        </span>
                                    `;

                                }).join('')}

                            </div>

                        </section>

                        <section class="detail-section">

                            <h2>
                                ${icon('sparkles')}
                                Điểm nổi bật
                            </h2>

                            <div class="detail-highlight-grid">

                                ${infoList(
                                    event.highlights,
                                    'check-circle'
                                )}

                            </div>

                        </section>

                        <section
                            class="detail-section"
                            id="detailSchedule"
                        >

                            <span class="eyebrow">
                                EVENT TIMELINE
                            </span>

                            <h2>Lịch trình chương trình</h2>

                            <p>
                                ${escapeHTML(dateOnly(event.date))}
                                · Giờ Việt Nam
                            </p>

                            <div class="event-timeline">

                                ${renderSchedule(event)}

                            </div>

                        </section>

                        <section
                            class="detail-section"
                            id="detailExperience"
                        >

                            <h2>Hoạt động trải nghiệm</h2>

                            <div class="detail-activity-grid">

                                ${infoList(
                                    event.activities,
                                    'star'
                                )}

                            </div>

                            ${renderDressCode(event)}

                        </section>

                        <section class="detail-section">

                            <h2>Hình ảnh sự kiện</h2>

                            <div class="detail-gallery">

                                ${(event.gallery && event.gallery.length
                                    ? event.gallery
                                    : [poster(event)]
                                ).map(function (image) {

                                    return `
                                        <img
                                            src="${escapeHTML(safeImage(image))}"
                                            alt="${escapeHTML(event.name)}"
                                            loading="lazy"
                                        >
                                    `;

                                }).join('')}

                            </div>

                        </section>

                        <section
                            class="detail-section"
                            id="detailRules"
                        >

                            <h2>
                                ${icon('shield-check')}
                                Quy định tham dự
                            </h2>

                            ${infoList(event.rules, 'check')}

                            <h3>Chính sách hủy vé</h3>

                            <p>
                                ${escapeHTML(
                                    event.cancellationPolicy ||
                                    'Có thể hủy vé chưa sử dụng trước thời điểm tổ chức.'
                                )}
                            </p>

                            <h3>Chính sách thanh toán</h3>

                            <p>
                                ${escapeHTML(
                                    event.paymentPolicy ||
                                    'Thanh toán giả lập.'
                                )}
                            </p>

                        </section>

                        <section class="detail-section">

                            <h2>Câu hỏi thường gặp</h2>

                            ${renderFAQ(event)}

                        </section>

                    </div>

                    <aside class="detail-sidebar">

                        <div class="detail-info-card">

                            <span class="eyebrow">
                                EVENT INFORMATION
                            </span>

                            <h2>Thông tin tổ chức</h2>

                            <div class="detail-info-row">

                                ${icon('calendar-days')}

                                <div>
                                    <small>Ngày tổ chức</small>
                                    <strong>
                                        ${escapeHTML(dateOnly(event.date))}
                                    </strong>
                                </div>

                            </div>

                            <div class="detail-info-row">

                                ${icon('clock')}

                                <div>
                                    <small>Giờ mở cổng</small>
                                    <strong>
                                        ${escapeHTML(event.openingTime || 'Chưa cập nhật')}
                                    </strong>
                                </div>

                            </div>

                            <div class="detail-info-row">

                                ${icon('clock')}

                                <div>
                                    <small>Giờ kết thúc</small>
                                    <strong>
                                        ${escapeHTML(event.endingTime || 'Chưa cập nhật')}
                                    </strong>
                                </div>

                            </div>

                            <div class="detail-info-row">

                                ${icon('timer')}

                                <div>
                                    <small>Thời lượng</small>
                                    <strong>
                                        ${escapeHTML(event.duration || 'Chưa cập nhật')}
                                    </strong>
                                </div>

                            </div>

                            <div class="detail-info-row">

                                ${icon('map-pin')}

                                <div>
                                    <small>Địa điểm</small>
                                    <strong>
                                        ${escapeHTML(event.venue)}
                                    </strong>
                                    <p>
                                        ${escapeHTML(event.venueAddress || '')}
                                    </p>
                                </div>

                            </div>

                            <div class="detail-info-row">

                                ${icon('users')}

                                <div>
                                    <small>Sức chứa</small>
                                    <strong>
                                        ${event.capacity} khách
                                    </strong>
                                </div>

                            </div>

                            <div class="detail-info-row">

                                ${icon('ticket')}

                                <div>
                                    <small>Số vé còn lại</small>
                                    <strong>
                                        ${remaining(event)} vé
                                    </strong>
                                </div>

                            </div>

                            <div class="detail-info-row">

                                ${icon('building-2')}

                                <div>
                                    <small>Đơn vị tổ chức</small>
                                    <strong>
                                        ${escapeHTML(
                                            event.organizer ||
                                            'EVENTPASS X ENTERTAINMENT'
                                        )}
                                    </strong>
                                </div>

                            </div>

                            <div class="detail-info-row">

                                ${icon('user-round')}

                                <div>
                                    <small>Độ tuổi tham dự</small>
                                    <strong>
                                        ${escapeHTML(event.ageLimit || 'Theo quy định sự kiện')}
                                    </strong>
                                </div>

                            </div>

                            <div class="detail-price-box">

                                <small>Giá vé từ</small>

                                <h2 class="price">
                                    ${money(minPrice(event))}
                                </h2>

                                <button
                                    class="primary"
                                    data-book="${event._id}"
                                    ${available(event) ? '' : 'disabled'}
                                >
                                    ${icon('ticket')}
                                    Chọn hạng vé
                                </button>

                            </div>

                            <p class="demo-note">
                                Sự kiện giả lập phục vụ đồ án,
                                không phải lịch biểu diễn chính thức
                                của nghệ sĩ.
                            </p>

                        </div>

                    </aside>

                </div>

            </div>
        `;
    }

    async function showDetail(id) {

        try {

            const event = await api('/events/' + id);

            selectedEvent = event;

            openModal(renderEventInformation(event));

        } catch (error) {

            toast(error.message, true);

        }
    }

    // ==========================================
    // SO DO SAN KHAU
    // ==========================================

    function renderStage(types) {

        const order = [
            'THE ONE',
            'PREMIUM',
            'VIP',
            'STANDARD'
        ];

        const sorted = types.slice().sort(function (a, b) {
            return order.indexOf(a.name) - order.indexOf(b.name);
        });

        return `
            <div class="stage-map">

                <div class="stage-header">
                    ${icon('music')}
                    MAIN STAGE
                </div>

                <div class="stage-light"></div>

                ${sorted.map(function (type, index) {

                    const disabled =
                        type.active === false ||
                        typeRemaining(type) === 0;

                    return `
                        <button
                            class="stage-zone"
                            data-select-tier="${escapeHTML(type.name)}"
                            style="
                                --zone-color:${safeColor(tierColors[type.name])};
                                width:${Math.min(100, 55 + index * 15)}%;
                            "
                            ${disabled ? 'disabled' : ''}
                        >

                            <strong>
                                ${escapeHTML(type.name)}
                            </strong>

                            <small>
                                ${typeRemaining(type)} vé còn lại
                            </small>

                        </button>
                    `;

                }).join('')}

                <div class="stage-entrance">
                    ${icon('door-open')}
                    LỐI VÀO
                </div>

                <p class="stage-note">
                    Sơ đồ minh họa khu vực tham dự
                </p>

            </div>
        `;
    }

    // ==========================================
    // HANG VE
    // ==========================================

    function renderTierCards(types) {

        return types.map(function (type) {

            const disabled =
                type.active === false ||
                typeRemaining(type) === 0;

            return `
                <button
                    class="ticket-tier-card"
                    data-select-tier="${escapeHTML(type.name)}"
                    style="--tier-color:${safeColor(tierColors[type.name])}"
                    ${disabled ? 'disabled' : ''}
                >

                    <span class="tier-icon">
                        ${icon(tierIcons[type.name] || 'ticket')}
                    </span>

                    <span class="tier-information">

                        <strong>
                            ${escapeHTML(type.name)}
                        </strong>

                        <small>
                            ${escapeHTML(type.zone)}
                        </small>

                        <small>
                            ${typeRemaining(type)} vé còn lại
                        </small>

                    </span>

                    <span class="tier-price">
                        ${money(type.price)}
                    </span>

                    <span class="tier-check">
                        ${icon('circle')}
                    </span>

                </button>
            `;

        }).join('');
    }

    async function showBooking(id) {

        try {

            const event = await api('/events/' + id);

            if (!available(event)) {
                throw new Error('Sự kiện không còn nhận đặt vé.');
            }

            selectedEvent = event;

            const types = getTypes(event);

            selectedType = types.find(function (type) {

                return type.active !== false &&
                    typeRemaining(type) > 0;

            });

            quantity = 1;

            renderBooking();

        } catch (error) {

            toast(error.message, true);

        }
    }

    function renderBooking() {

        const event = selectedEvent;
        const types = getTypes(event);

        openModal(`

            <div class="seating-layout">

                <div class="seating-left">

                    <div class="seating-poster">

                        <img
                            src="${escapeHTML(poster(event))}"
                            alt="${escapeHTML(event.name)}"
                        >

                        <div class="seating-poster-overlay">

                            <span>EVENTPASS X</span>

                            <h2>
                                ${escapeHTML(event.name)}
                            </h2>

                        </div>

                    </div>

                    <div class="event-detail-box">

                        <h3>${escapeHTML(event.name)}</h3>

                        <p>
                            ${icon('map-pin')}
                            ${escapeHTML(event.venue)}
                        </p>

                        <p>
                            ${icon('calendar-days')}
                            ${escapeHTML(dateOnly(event.date))}
                        </p>

                        <p>
                            ${icon('clock')}
                            ${escapeHTML(event.openingTime || '')}
                            -
                            ${escapeHTML(event.endingTime || '')}
                        </p>

                        <p>
                            ${escapeHTML(event.description)}
                        </p>

                        <button
                            class="secondary"
                            data-detail="${event._id}"
                        >
                            Xem thông tin sự kiện
                        </button>

                    </div>

                    <div class="seating-heading">
                        <h3>Sơ đồ khu vực</h3>
                    </div>

                    ${renderStage(types)}

                </div>

                <div class="seating-right">

                    <span class="eyebrow">
                        SELECT YOUR EXPERIENCE
                    </span>

                    <h2>Chọn hạng vé</h2>

                    <p>
                        Lựa chọn trải nghiệm phù hợp với bạn.
                    </p>

                    <div class="ticket-tier-list">

                        ${renderTierCards(types)}

                    </div>

                    <div
                        id="selectedBenefits"
                        class="selected-benefits"
                    ></div>

                    <div class="booking-box">

                        <div class="booking-row">

                            <span>Hạng vé</span>

                            <strong id="selectedTierName"></strong>

                        </div>

                        <div class="booking-row">

                            <span>Đơn giá</span>

                            <strong id="selectedUnitPrice"></strong>

                        </div>

                        <div class="booking-row">

                            <span>Số lượng</span>

                            <div class="quantity-control">

                                <button
                                    type="button"
                                    id="minusQuantity"
                                >
                                    ${icon('minus')}
                                </button>

                                <input
                                    id="ticketQuantity"
                                    value="1"
                                    readonly
                                >

                                <button
                                    type="button"
                                    id="plusQuantity"
                                >
                                    ${icon('plus')}
                                </button>

                            </div>

                        </div>

                        <p id="remainingPreview"></p>

                        <div class="booking-total">

                            <span>Tổng thanh toán</span>

                            <strong id="totalPrice"></strong>

                        </div>

                        <button
                            class="primary"
                            id="confirmBooking"
                        >
                            ${icon('credit-card')}

                            <span id="bookingLabel">
                                Tiếp tục thanh toán
                            </span>

                        </button>

                        <small>
                            Thanh toán giả lập, không mất tiền thật.
                        </small>

                    </div>

                </div>

            </div>
        `);

        bind('minusQuantity', 'click', function () {

            quantity = Math.max(1, quantity - 1);

            updateSelection();
        });

        bind('plusQuantity', 'click', function () {

            quantity = Math.min(
                maxQuantity(),
                quantity + 1
            );

            updateSelection();
        });

        bind('confirmBooking', 'click', showCheckout);

        updateSelection();
    }

    function maxQuantity() {

        if (!selectedEvent || !selectedType) {
            return 0;
        }

        return Math.min(
            10,
            remaining(selectedEvent),
            typeRemaining(selectedType)
        );
    }

    function selectTier(name) {

        if (!selectedEvent || booking) {
            return;
        }

        const type = getTypes(selectedEvent).find(function (item) {
            return item.name === name;
        });

        if (
            !type ||
            type.active === false ||
            typeRemaining(type) === 0
        ) {
            return;
        }

        selectedType = type;
        quantity = 1;

        updateSelection();
    }

    function updateSelection() {

        if (!selectedType) {
            return;
        }

        document.querySelectorAll(
            '[data-select-tier]'
        ).forEach(function (element) {

            const selected =
                element.dataset.selectTier === selectedType.name;

            element.classList.toggle('selected', selected);

            element.setAttribute(
                'aria-pressed',
                String(selected)
            );

            const check = element.querySelector('.tier-check');

            if (check) {
                check.innerHTML = icon(
                    selected ? 'check-circle' : 'circle'
                );
            }
        });

        setText('selectedTierName', selectedType.name);

        setText(
            'selectedUnitPrice',
            money(selectedType.price)
        );

        setText(
            'totalPrice',
            money(selectedType.price * quantity)
        );

        setText(
            'remainingPreview',
            'Còn ' + typeRemaining(selectedType) +
            ' vé trong khu vực này.'
        );

        $('ticketQuantity').value = quantity;

        $('minusQuantity').disabled = quantity <= 1;

        $('plusQuantity').disabled =
            quantity >= maxQuantity();

        $('confirmBooking').disabled =
            maxQuantity() < 1;

        $('selectedBenefits').innerHTML = `
            <h3>Quyền lợi ${escapeHTML(selectedType.name)}</h3>

            ${infoList(
                selectedType.benefits,
                'check-circle'
            )}
        `;

        icons();
    }

    // ==========================================
    // THANH TOAN GIA LAP
    // ==========================================

    function showCheckout() {

        if (
            !selectedEvent ||
            !selectedType ||
            quantity < 1 ||
            quantity > maxQuantity()
        ) {
            toast('Số lượng vé không hợp lệ.', true);
            return;
        }

        openModal(`

            <div class="checkout-panel">

                <span class="eyebrow">
                    EVENTPASS X — SECURE CHECKOUT
                </span>

                <h2>Xác nhận thanh toán</h2>

                <div class="checkout-event">

                    <img
                        src="${escapeHTML(poster(selectedEvent))}"
                        alt="${escapeHTML(selectedEvent.name)}"
                    >

                    <div>

                        <h3>
                            ${escapeHTML(selectedEvent.name)}
                        </h3>

                        <p>
                            ${escapeHTML(selectedType.name)}
                        </p>

                        <p>
                            ${escapeHTML(dateOnly(selectedEvent.date))}
                        </p>

                    </div>

                </div>

                <div class="checkout-summary">

                    <div>
                        <span>Khách hàng</span>
                        <strong>${escapeHTML(user.name)}</strong>
                    </div>

                    <div>
                        <span>Hạng vé</span>
                        <strong>${escapeHTML(selectedType.name)}</strong>
                    </div>

                    <div>
                        <span>Khu vực</span>
                        <strong>${escapeHTML(selectedType.zone)}</strong>
                    </div>

                    <div>
                        <span>Số lượng</span>
                        <strong>${quantity} vé</strong>
                    </div>

                    <div>
                        <span>Đơn giá</span>
                        <strong>${money(selectedType.price)}</strong>
                    </div>

                    <div>
                        <span>Phí dịch vụ</span>
                        <strong>0 đ</strong>
                    </div>

                </div>

                <div class="checkout-payment">

                    ${icon('credit-card')}

                    <div>

                        <strong>Thanh toán giả lập</strong>

                        <p>
                            Không yêu cầu thông tin ngân hàng.
                        </p>

                    </div>

                </div>

                <div class="booking-total">

                    <span>Tổng thanh toán</span>

                    <strong>
                        ${money(selectedType.price * quantity)}
                    </strong>

                </div>

                <button class="primary" id="payButton">

                    ${icon('lock-keyhole')}

                    Xác nhận đặt vé

                </button>

                <button class="secondary" id="backBooking">
                    Quay lại chọn vé
                </button>

            </div>
        `);

        bind('payButton', 'click', bookTickets);

        bind('backBooking', 'click', renderBooking);
    }

    async function bookTickets() {

        if (booking || !selectedEvent || !selectedType) {
            return;
        }

        booking = true;

        $('payButton').disabled = true;
        $('backBooking').disabled = true;

        $('payButton').textContent = 'Đang xử lý...';

        try {

            const body = {
                quantity: quantity,
                tier: selectedType.name
            };

            if (
                selectedEvent.seatingEnabled &&
                selectedType._id
            ) {
                body.ticketTypeId = selectedType._id;
            }

            const data = await api(
                '/events/' + selectedEvent._id + '/book',
                {
                    method: 'POST',
                    body: body
                }
            );

            booking = false;

            openModal(`

                <div class="checkout-success">

                    <div class="success-icon">
                        ${icon('check-circle')}
                    </div>

                    <span class="eyebrow">
                        WELCOME TO EVENTPASS X
                    </span>

                    <h2>Đặt vé thành công!</h2>

                    <p>
                        Vé điện tử đã được lưu vào tài khoản.
                    </p>

                    <h3>
                        ${escapeHTML(data.eventName || selectedEvent.name)}
                    </h3>

                    <p>
                        ${escapeHTML(data.tier)}
                        · ${data.quantity || quantity} vé
                    </p>

                    <p>
                        Mã đơn:
                        ${escapeHTML(data.orderCode || '')}
                    </p>

                    <h2 class="price">
                        ${money(data.total)}
                    </h2>

                    <button
                        class="primary"
                        data-page="tickets"
                    >
                        ${icon('wallet')}
                        Xem vé của tôi
                    </button>

                    <button
                        class="secondary"
                        data-page="home"
                    >
                        Tiếp tục khám phá
                    </button>

                </div>
            `);

            toast('Đặt vé thành công.');

        } catch (error) {

            booking = false;

            $('payButton').disabled = false;
            $('backBooking').disabled = false;

            $('payButton').textContent =
                'Xác nhận đặt vé';

            toast(error.message, true);
        }
    }

    // ==========================================
    // VI VE DIEN TU
    // ==========================================

    function ticketPrice(ticket) {

        if (
            ticket.price === null ||
            ticket.price === undefined
        ) {
            return null;
        }

        return Number(ticket.price);
    }

    function ticketTier(ticket) {

        return ticket.tier ||
            (ticket.event && ticket.event.tier) ||
            'STANDARD';
    }

    function groupTickets() {

        const groups = new Map();

        tickets.forEach(function (ticket) {

            const event = ticket.event || {
                _id: ticket._id,
                name: 'Sự kiện không còn tồn tại'
            };

            const tier = ticketTier(ticket);
            const price = ticketPrice(ticket);

            const key = JSON.stringify([
                event._id,
                tier,
                price
            ]);

            if (!groups.has(key)) {

                groups.set(key, {
                    event: event,
                    tier: tier,
                    price: price,
                    tickets: []
                });
            }

            groups.get(key).tickets.push(ticket);
        });

        return Array.from(groups.values());
    }

    function ticketStatus(status) {

        const labels = {
            valid: 'Còn hiệu lực',
            used: 'Đã check-in',
            cancelled: 'Đã hủy'
        };

        return labels[status] || 'Không xác định';
    }

    function individualTicket(ticket, index) {

        const canCancel =
            ticket.status === 'valid' &&
            ticket.event &&
            new Date(ticket.event.date).getTime() > Date.now();

        return `

            <div class="individual-ticket">

                <div class="individual-ticket-icon">
                    ${icon('ticket')}
                </div>

                <div class="individual-ticket-info">

                    <strong>Vé số ${index + 1}</strong>

                    <span class="ticket-status ${escapeHTML(ticket.status)}">
                        ${ticketStatus(ticket.status)}
                    </span>

                    <small>
                        ${escapeHTML(ticket.code)}
                    </small>

                    <small>
                        ${escapeHTML(ticket.zone || '')}
                    </small>

                </div>

                <div class="individual-ticket-actions">

                    ${ticket.status === 'valid' ? `

                        <button
                            class="primary"
                            data-qr="${ticket._id}"
                        >
                            ${icon('qr-code')}
                            Mã QR
                        </button>

                    ` : ''}

                    ${canCancel ? `

                        <button
                            class="secondary"
                            data-cancel="${ticket._id}"
                        >
                            Hủy vé
                        </button>

                    ` : ''}

                </div>

            </div>
        `;
    }

    function groupCard(group, index) {

        const event = group.event;

        const valid = group.tickets.filter(function (ticket) {
            return ticket.status === 'valid';
        }).length;

        const used = group.tickets.filter(function (ticket) {
            return ticket.status === 'used';
        }).length;

        const cancelled = group.tickets.filter(function (ticket) {
            return ticket.status === 'cancelled';
        }).length;

        const total = group.price === null
            ? null
            : group.price * (valid + used);

        return `

            <article class="group-ticket-card">

                <div class="group-ticket-main">

                    <img
                        src="${escapeHTML(poster(event))}"
                        alt="${escapeHTML(event.name)}"
                    >

                    <div class="group-ticket-info">

                        <span class="eyebrow">
                            X-TICKET WALLET
                        </span>

                        <h2>${escapeHTML(event.name)}</h2>

                        <div class="event-tags">

                            <span class="tier">
                                ${escapeHTML(group.tier)}
                            </span>

                            <span class="badge">
                                ${group.tickets.length} vé
                            </span>

                        </div>

                        <p>
                            ${icon('map-pin')}
                            ${escapeHTML(event.venue || '')}
                        </p>

                        <p>
                            ${icon('calendar-days')}
                            ${escapeHTML(dateOnly(event.date))}
                        </p>

                        <div class="group-status">

                            <span class="ticket-status valid">
                                ${valid} hiệu lực
                            </span>

                            <span class="ticket-status used">
                                ${used} đã dùng
                            </span>

                            <span class="ticket-status cancelled">
                                ${cancelled} đã hủy
                            </span>

                        </div>

                        <p>
                            Đơn giá: ${money(group.price)}
                        </p>

                        <h3 class="price">
                            ${money(total)}
                        </h3>

                        <button
                            class="secondary group-expand"
                            data-group="${index}"
                            aria-expanded="false"
                        >
                            ${icon('chevron-down')}
                            Xem ${group.tickets.length} vé
                        </button>

                    </div>

                </div>

                <div
                    class="group-ticket-details"
                    id="ticketGroup${index}"
                    hidden
                >

                    ${group.tickets.map(individualTicket).join('')}

                </div>

            </article>
        `;
    }

    async function loadTickets() {

        try {

            const data = await api('/tickets');

            tickets = Array.isArray(data)
                ? data
                : data.tickets || [];

            renderTickets();

        } catch (error) {

            toast(error.message, true);

        }
    }

    function renderTickets() {

        ticketGroups = groupTickets();

        const activeTickets = tickets.filter(function (ticket) {
            return ticket.status !== 'cancelled';
        });

        const valid = tickets.filter(function (ticket) {
            return ticket.status === 'valid';
        }).length;

        const used = tickets.filter(function (ticket) {
            return ticket.status === 'used';
        }).length;

        const unknown = activeTickets.filter(function (ticket) {
            return ticketPrice(ticket) === null;
        }).length;

        const total = activeTickets.reduce(function (sum, ticket) {
            return sum + (ticketPrice(ticket) || 0);
        }, 0);

        $('ticketList').innerHTML = `

            <div class="wallet-wrapper">

                <div class="wallet-summary">

                    <div class="wallet-stat">

                        ${icon('ticket')}

                        <div>
                            <small>Tổng vé chưa hủy</small>
                            <h2>${activeTickets.length}</h2>
                        </div>

                    </div>

                    <div class="wallet-stat">

                        ${icon('check-circle')}

                        <div>
                            <small>Còn hiệu lực</small>
                            <h2>${valid}</h2>
                        </div>

                    </div>

                    <div class="wallet-stat">

                        ${icon('scan-line')}

                        <div>
                            <small>Đã check-in</small>
                            <h2>${used}</h2>
                        </div>

                    </div>

                    <div class="wallet-stat">

                        ${icon('layers')}

                        <div>
                            <small>Nhóm vé</small>
                            <h2>${ticketGroups.length}</h2>
                        </div>

                    </div>

                </div>

                <div class="wallet-total">

                    <span>Tổng giá trị vé chưa hủy</span>

                    <h2>${money(total)}</h2>

                    ${unknown
                        ? '<p>Chưa bao gồm ' + unknown + ' vé chưa xác định giá.</p>'
                        : ''}

                </div>

                <div class="wallet-heading">

                    <h2>Bộ sưu tập vé của bạn</h2>

                    <p>
                        EVENTPASS X — DIGITAL TICKET COLLECTION
                    </p>

                </div>

                <div class="group-ticket-grid">

                    ${ticketGroups.length
                        ? ticketGroups.map(groupCard).join('')
                        : '<div class="empty-state">Bạn chưa có vé sự kiện.</div>'}

                </div>

            </div>
        `;

        icons();
    }

    function toggleGroup(index) {

        const group = $('ticketGroup' + index);

        if (!group) {
            return;
        }

        group.hidden = !group.hidden;

        const button = document.querySelector(
            '[data-group="' + index + '"]'
        );

        if (button) {

            button.setAttribute(
                'aria-expanded',
                String(!group.hidden)
            );

            button.innerHTML = group.hidden
                ? icon('chevron-down') +
                    ' Xem ' +
                    ticketGroups[index].tickets.length +
                    ' vé'
                : icon('chevron-up') + ' Thu gọn';
        }

        icons();
    }

    // ==========================================
    // HIEN THI QR
    // ==========================================

    function showQR(id) {

        const ticket = tickets.find(function (item) {
            return item._id === id;
        });

        if (!ticket || ticket.status !== 'valid') {

            toast('Vé không còn hiệu lực.', true);

            return;
        }

        const event = ticket.event || {};

        openModal(`

            <div class="digital-pass">

                <span class="eyebrow">
                    EVENTPASS X — LUXE REBEL
                </span>

                <h2>${escapeHTML(event.name)}</h2>

                <span class="tier">
                    ${escapeHTML(ticketTier(ticket))}
                </span>

                <p>
                    ${escapeHTML(ticket.zone || '')}
                </p>

                <p>
                    ${escapeHTML(formatDate(event.date))}
                </p>

                <div class="qr-frame">

                    <div id="qrCode"></div>

                </div>

                <span class="ticket-status valid">
                    VÉ CÒN HIỆU LỰC
                </span>

                <p>Xuất trình mã QR khi check-in.</p>

                <strong class="ticket-code">
                    ${escapeHTML(ticket.code)}
                </strong>

                <button class="secondary" id="copyCode">

                    ${icon('copy')}

                    Sao chép mã vé

                </button>

            </div>
        `);

        if (window.QRCode) {

            new window.QRCode($('qrCode'), {
                text: ticket.code,
                width: 250,
                height: 250,
                colorDark: '#000000',
                colorLight: '#ffffff',
                correctLevel: window.QRCode.CorrectLevel.M
            });

        } else {

            $('qrCode').textContent =
                'Không tải được QR. Hãy sử dụng mã vé bên dưới.';
        }

        bind('copyCode', 'click', async function () {

            try {

                await navigator.clipboard.writeText(
                    ticket.code
                );

                toast('Đã sao chép mã vé.');

            } catch (error) {

                toast('Không thể sao chép tự động.', true);
            }
        });
    }

    // ==========================================
    // HUY VE
    // ==========================================

    async function cancelTicket(id) {

        if (!confirm('Bạn có chắc chắn muốn hủy vé này?')) {
            return;
        }

        try {

            const data = await api(
                '/tickets/' + id + '/cancel',
                {
                    method: 'PUT'
                }
            );

            toast(data.message || 'Hủy vé thành công.');

            await loadTickets();

        } catch (error) {

            toast(error.message, true);

        }
    }

    // ==========================================
    // XU LY CAC NUT BAM
    // ==========================================

    document.addEventListener('click', function (event) {

        const button = event.target.closest(
            'button, a[data-page]'
        );

        if (!button || button.disabled || booking) {
            return;
        }

        const data = button.dataset;

        if (data.page) {

            event.preventDefault();

            showPage(data.page);

        } else if (data.detail) {

            showDetail(data.detail);

        } else if (data.book) {

            showBooking(data.book);

        } else if (data.selectTier) {

            selectTier(data.selectTier);

        } else if (data.group !== undefined) {

            toggleGroup(Number(data.group));

        } else if (data.qr) {

            showQR(data.qr);

        } else if (data.cancel) {

            cancelTicket(data.cancel);

        } else if (data.scrollDetail) {

            const section = $(data.scrollDetail);

            if (section) {

                section.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        }
    });

    bind('search', 'input', renderEvents);
    bind('category', 'change', renderEvents);
    bind('sort', 'change', renderEvents);

    bind('closeModal', 'click', function () {
        closeModal(false);
    });

    bind('detailModal', 'click', function (event) {

        if (event.target === $('detailModal')) {
            closeModal(false);
        }
    });

    bind('discover', 'click', function () {

        const heading = $('eventHeading') || $('eventList');

        if (heading) {

            heading.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });

    bind('logout', 'click', function () {

        if (confirm('Bạn muốn đăng xuất?')) {
            logout();
        }
    });

    bind('profileLogout', 'click', function () {

        if (confirm('Bạn muốn đăng xuất?')) {
            logout();
        }
    });

    document.addEventListener('keydown', function (event) {

        if (event.key === 'Escape') {
            closeModal(false);
        }
    });

    // ==========================================
    // KHOI TAO
    // ==========================================

    function init() {

        try {

            user = JSON.parse(
                sessionStorage.getItem('eventpassUser') || 'null'
            );

        } catch (error) {

            user = null;
        }

        if (
            !user ||
            !user.token ||
            user.role !== 'customer'
        ) {

            window.location.replace('/');

            return;
        }

        setText('welcomeName', user.name);
        setText('profileName', user.name);
        setText('profileEmail', user.email);

        setText(
            'profilePhone',
            user.phone || 'Chưa cập nhật'
        );

        showPage('home');

        icons();
    }

    init();

})();