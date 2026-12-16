(function() {

        'use strict';

        const $ = function(id) {
            return document.getElementById(id);
        };

        let user = null;
        let events = [];
        let editingEvent = null;
        let toastTimer = null;
        let saving = false;
        let currentPage = 'dashboard';

        const pageNames = {
            dashboard: 'Tổng quan',
            events: 'Quản lý sự kiện',
            editor: 'Quản lý nội dung sự kiện',
            guests: 'Khách tham dự',
            checkin: 'Kiểm tra vé điện tử',
            account: 'Tài khoản cá nhân'
        };

        const tierConfig = [

            {
                name: 'STANDARD',
                prefix: 'standard',
                price: 1800000,
                ratio: 0.4,
                icon: 'ticket',
                color: '#6c9276'
            },

            {
                name: 'VIP',
                prefix: 'vip',
                price: 3500000,
                ratio: 0.3,
                icon: 'star',
                color: '#9cacc1'
            },

            {
                name: 'PREMIUM',
                prefix: 'premium',
                price: 6500000,
                ratio: 0.2,
                icon: 'gem',
                color: '#c9a653'
            },

            {
                name: 'THE ONE',
                prefix: 'theOne',
                price: 12500000,
                ratio: 0.1,
                icon: 'crown',
                color: '#b53b49'
            }

        ];

        const songImages = {

            'BREAK THE RULES': {
                image: '/images/power.jpg',
                song: 'POWER',
                artist: 'G-Dragon'
            },

            'NO LABEL': {
                image: '/images/too-bad.jpg',
                song: 'TOO BAD',
                artist: 'G-Dragon'
            },

            'ART IS CHAOS': {
                image: '/images/coup-detat.jpg',
                song: "COUP D'ETAT",
                artist: 'G-Dragon'
            },

            'REBEL NIGHT': {
                image: '/images/crooked.jpg',
                song: 'CROOKED',
                artist: 'G-Dragon'
            },

            'SOLE CULTURE': {
                image: '/images/one-of-a-kind.jpg',
                song: 'ONE OF A KIND',
                artist: 'G-Dragon'
            },

            'ZERO LIMIT': {
                image: '/images/crayon.jpg',
                song: 'CRAYON',
                artist: 'G-Dragon'
            },

            'DAISY AFTER DARK': {
                image: '/images/untitled.jpg',
                song: 'UNTITLED, 2014',
                artist: 'G-Dragon'
            },

            'CHROME SESSION': {
                image: '/images/heartbreaker.jpg',
                song: 'HEARTBREAKER',
                artist: 'G-Dragon'
            },

            'IVORY GALLERY': {
                image: '/images/butterfly.jpg',
                song: 'BUTTERFLY',
                artist: 'G-Dragon'
            },

            'THE DROP': {
                image: '/images/home-sweet-home.jpg',
                song: 'HOME SWEET HOME',
                artist: 'G-Dragon'
            },

            'GOLDEN HOUR': {
                image: '/images/still-life.jpg',
                song: 'STILL LIFE',
                artist: 'BIGBANG'
            },

            'PRIVATE SOUND': {
                image: '/images/ubermensch.jpg',
                song: 'UBERMENSCH',
                artist: 'G-Dragon'
            }

        };

        // =========================================
        // CAC HAM HO TRO
        // =========================================

        function icons() {

            if (
                window.lucide &&
                typeof window.lucide.createIcons === 'function'
            ) {
                window.lucide.createIcons();
            }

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

        function setText(id, value) {

            const element = $(id);

            if (element) {
                element.textContent = value;
            }

        }

        function setValue(id, value) {

            const element = $(id);

            if (element) {

                element.value =
                    value === null || value === undefined ?
                    '' :
                    value;

            }

        }

        function setChecked(id, value) {

            const element = $(id);

            if (element) {
                element.checked = Boolean(value);
            }

        }

        function number(value) {

            const result = Number(value);

            return Number.isFinite(result) ? result : 0;

        }

        function money(value) {

            return new Intl.NumberFormat('vi-VN', {
                style: 'currency',
                currency: 'VND'
            }).format(number(value));

        }

        function formatNumber(value) {

            return new Intl.NumberFormat('vi-VN')
                .format(number(value));

        }

        function formatDate(value) {

            if (!value) {
                return 'Chưa cập nhật';
            }

            const date = new Date(value);

            if (Number.isNaN(date.getTime())) {
                return 'Không xác định';
            }

            return date.toLocaleString('vi-VN');

        }

        function localDate(value) {

            if (!value) {
                return '';
            }

            const date = new Date(value);

            if (Number.isNaN(date.getTime())) {
                return '';
            }

            const offset = date.getTimezoneOffset() * 60000;

            return new Date(date.getTime() - offset)
                .toISOString()
                .slice(0, 16);

        }

        function asArray(data, key) {

            if (Array.isArray(data)) {
                return data;
            }

            if (data && Array.isArray(data[key])) {
                return data[key];
            }

            return [];

        }

        function firstNumber() {

            for (let i = 0; i < arguments.length; i++) {

                const value = arguments[i];

                if (
                    value !== undefined &&
                    value !== null &&
                    value !== '' &&
                    Number.isFinite(Number(value))
                ) {
                    return Number(value);
                }

            }

            return 0;

        }

        function lines(value) {

            return String(value || '')
                .split(/\r?\n/)
                .map(function(item) {
                    return item.trim();
                })
                .filter(Boolean);

        }

        function commas(value) {

            return String(value || '')
                .split(',')
                .map(function(item) {
                    return item.trim();
                })
                .filter(Boolean);

        }

        function joinLines(value) {

            return Array.isArray(value) ?
                value.join('\n') :
                '';

        }

        function joinCommas(value) {

            return Array.isArray(value) ?
                value.join(', ') :
                '';

        }

        function toast(message, type) {

            const element = $('toast');

            if (!element) {
                return;
            }

            clearTimeout(toastTimer);

            element.textContent = message;

            element.className =
                'toast ' + (type === 'error' ? 'error' : 'success');

            element.hidden = false;

            toastTimer = setTimeout(function() {
                element.hidden = true;
            }, 4500);

        }

        function isAdmin() {

            return Boolean(user && user.role === 'admin');

        }

        function canCheckin() {

            return Boolean(
                user &&
                (
                    user.role === 'admin' ||
                    user.role === 'staff'
                )
            );

        }

        // =========================================
        // REST API
        // =========================================

        async function api(path, options) {

            options = options || {};

            const headers = {
                Accept: 'application/json'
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

                headers['Content-Type'] = 'application/json';

                config.body = JSON.stringify(options.body);

            }

            let response;

            try {

                response = await fetch('/api' + path, config);

            } catch (error) {

                throw new Error(
                    'Không thể kết nối máy chủ. Hãy kiểm tra backend.'
                );

            }

            const text = await response.text();

            let data = {};

            if (text) {

                try {

                    data = JSON.parse(text);

                } catch (error) {

                    throw new Error(
                        'Máy chủ trả về dữ liệu không hợp lệ.'
                    );

                }

            }

            if (
                response.status === 401 &&
                path !== '/auth/login'
            ) {

                logout();

                throw new Error(
                    'Phiên đăng nhập đã hết hạn.'
                );

            }

            if (!response.ok) {

                throw new Error(
                    data.message ||
                    data.error ||
                    'Yêu cầu thất bại: HTTP ' + response.status
                );

            }

            return data;

        }

        // =========================================
        // DANG NHAP - DANG XUAT
        // =========================================

        function showLogin() {

            $('loginPage').hidden = false;
            $('workspace').hidden = true;
            $('loginError').hidden = true;

            document.body.classList.remove('sidebar-open');

            icons();

        }

        function showWorkspace() {

            if (!user || !user.token) {

                showLogin();

                return;

            }

            if (user.role === 'customer') {

                window.location.replace('/customer.html');

                return;

            }

            if (
                user.role !== 'admin' &&
                user.role !== 'staff'
            ) {

                logout();

                return;

            }

            $('loginPage').hidden = true;
            $('workspace').hidden = false;

            document.querySelectorAll('[data-admin]')
                .forEach(function(element) {

                    element.hidden = !isAdmin();

                });

            setText('accountName', user.name || 'Người dùng');
            setText('accountEmail', user.email || '');

            setText(
                'accountRole',
                isAdmin() ? 'Quản trị viên' : 'Nhân viên'
            );

            checkHealth();

            showPage(
                isAdmin() ? 'dashboard' : 'checkin'
            );

            icons();

        }

        function logout() {

            sessionStorage.removeItem('eventpassUser');

            user = null;
            events = [];
            editingEvent = null;

            if ($('loginForm')) {
                $('loginForm').reset();
            }

            showLogin();

        }

        $('loginForm').addEventListener(
            'submit',
            async function(event) {

                event.preventDefault();

                const email = $('email').value.trim();
                const password = $('password').value;

                const button = $('loginForm')
                    .querySelector('button[type="submit"]');

                $('loginError').hidden = true;

                button.disabled = true;

                button.innerHTML =
                    '<i data-lucide="loader-circle"></i> Đang đăng nhập...';

                icons();

                try {

                    const data = await api('/auth/login', {

                        method: 'POST',

                        body: {
                            email: email,
                            password: password
                        }

                    });

                    const account = data.user || data;

                    const token = data.token || account.token;

                    if (!token || !account.role) {

                        throw new Error(
                            'Thông tin đăng nhập không hợp lệ.'
                        );

                    }

                    user = Object.assign({}, account, {
                        token: token
                    });

                    sessionStorage.setItem(
                        'eventpassUser',
                        JSON.stringify(user)
                    );

                    showWorkspace();

                    toast('Đăng nhập thành công.');

                } catch (error) {

                    $('loginError').textContent = error.message;
                    $('loginError').hidden = false;

                } finally {

                    button.disabled = false;

                    button.innerHTML =
                        '<i data-lucide="log-in"></i> Đăng nhập';

                    icons();

                }

            }
        );

        $('togglePassword').addEventListener(
            'click',
            function() {

                const input = $('password');

                const visible = input.type === 'text';

                input.type = visible ? 'password' : 'text';

                this.innerHTML = visible ?
                    '<i data-lucide="eye"></i>' :
                    '<i data-lucide="eye-off"></i>';

                icons();

            }
        );

        // =========================================
        // KIEM TRA KET NOI
        // =========================================

        async function checkHealth() {

            try {

                await api('/health');

                $('connectionDot').className = 'online';

                setText(
                    'connectionText',
                    'Hệ thống đang hoạt động'
                );

            } catch (error) {

                $('connectionDot').className = 'offline';

                setText(
                    'connectionText',
                    'Mất kết nối máy chủ'
                );

            }

        }

        // =========================================
        // DIEU HUONG
        // =========================================

        function showPage(page, keepEditor) {

            if (!user) {
                return;
            }

            if (!pageNames[page]) {
                return;
            }

            if (
                ['dashboard', 'editor', 'guests'].includes(page) &&
                !isAdmin()
            ) {

                toast(
                    'Bạn không có quyền truy cập.',
                    'error'
                );

                return;

            }

            if (saving && page !== 'editor') {

                toast(
                    'Vui lòng chờ quá trình lưu hoàn tất.',
                    'error'
                );

                return;

            }

            currentPage = page;

            document.querySelectorAll('#workspace .page')
                .forEach(function(element) {

                    const active =
                        element.id === page + 'Page';

                    element.hidden = !active;

                    element.classList.toggle(
                        'active',
                        active
                    );

                });

            document.querySelectorAll(
                '#workspace .sidebar-nav [data-page]'
            ).forEach(function(element) {

                element.classList.toggle(
                    'active',
                    element.dataset.page === page
                );

            });

            setText('pageTitle', pageNames[page]);

            document.body.classList.remove('sidebar-open');

            if (page === 'dashboard') {
                loadDashboard();
            }

            if (page === 'events') {
                loadEvents();
            }

            if (page === 'guests') {
                loadGuests();
            }

            if (page === 'editor' && !keepEditor) {
                resetEditor();
            }

            if (page === 'checkin' && isAdmin()) {
                loadCheckinHistory();
            }

            window.scrollTo(0, 0);

            icons();

        }

        // =========================================
        // DASHBOARD
        // =========================================

        async function loadDashboard() {

            if (!isAdmin()) {
                return;
            }

            try {

                const result = await Promise.all([
                    api('/stats'),
                    api('/events')
                ]);

                const stats = result[0].stats || result[0];

                events = asArray(result[1], 'events');

                const inventory = stats.inventory || {};

                const totalCapacity = events.reduce(
                    function(sum, event) {
                        return sum + number(event.capacity);
                    },
                    0
                );

                const totalSold = events.reduce(
                    function(sum, event) {
                        return sum + number(event.sold);
                    },
                    0
                );

                const capacity = firstNumber(
                    inventory.totalCapacity,
                    totalCapacity
                );

                const sold = firstNumber(
                    inventory.totalSold,
                    totalSold
                );

                const remaining = Math.max(
                    0,
                    firstNumber(
                        inventory.remaining,
                        capacity - sold
                    )
                );

                const occupancy = capacity > 0 ?
                    sold / capacity * 100 :
                    0;

                setText(
                    'totalEvents',
                    formatNumber(
                        firstNumber(
                            stats.totalEvents,
                            stats.events,
                            events.length
                        )
                    )
                );

                setText(
                    'totalTickets',
                    formatNumber(
                        firstNumber(
                            stats.totalTickets,
                            stats.tickets,
                            sold
                        )
                    )
                );

                setText(
                    'totalCustomers',
                    formatNumber(
                        firstNumber(
                            stats.totalCustomers,
                            stats.customers
                        )
                    )
                );

                setText(
                    'totalUsed',
                    formatNumber(
                        firstNumber(
                            stats.totalUsed,
                            stats.used
                        )
                    )
                );

                setText(
                    'totalRevenue',
                    money(
                        firstNumber(
                            stats.totalRevenue,
                            stats.revenue
                        )
                    )
                );

                setText(
                    'totalRemaining',
                    formatNumber(remaining)
                );

                setText(
                    'occupancyRate',
                    occupancy.toFixed(1) + '%'
                );

                renderChart(events);

                renderTierStats(stats.tierStats);

                $('featured').innerHTML = events.length

                    ?
                    events.map(eventCard).join('')

                : '<div class="empty-state">Chưa có sự kiện.</div>';

                setupImages($('featured'));

                icons();

            } catch (error) {

                toast(error.message, 'error');

            }

        }

        function renderChart(items) {

            const container = $('chart');

            if (!items.length) {

                container.innerHTML =
                    '<div class="empty-state">Chưa có dữ liệu.</div>';

                return;

            }

            container.innerHTML = items.map(
                function(event) {

                    const capacity = number(event.capacity);
                    const sold = number(event.sold);

                    const percent = capacity > 0

                        ?
                        Math.min(100, sold / capacity * 100)

                    : 0;

                    return `

                    <div class="chart-row">

                        <div class="chart-label">

                            <strong>
                                ${escapeHTML(event.name)}
                            </strong>

                            <span>
                                ${formatNumber(sold)}
                                /
                                ${formatNumber(capacity)}
                                vé
                            </span>

                        </div>

                        <div class="chart-track">

                            <div
                                class="chart-fill"
                                style="width:${percent}%"
                            ></div>

                        </div>

                    </div>

                `;

                }
            ).join('');

        }

        function renderTierStats(data) {

            const rows = Array.isArray(data) ? data : [];

            $('tierStats').innerHTML = tierConfig.map(
                function(tier) {

                    const item = rows.find(function(row) {

                        return (
                            row._id === tier.name ||
                            row.tier === tier.name ||
                            row.name === tier.name
                        );

                    }) || {};

                    const sold = firstNumber(
                        item.totalTickets,
                        item.count,
                        item.sold,
                        item.quantity,
                        item.tickets
                    );

                    const revenue = firstNumber(
                        item.revenue,
                        item.totalRevenue,
                        item.total
                    );

                    return `

                    <tr>

                        <td>

                            <span
                                class="tier"
                                style="color:${tier.color}"
                            >

                                ${escapeHTML(tier.name)}

                            </span>

                        </td>

                        <td>${formatNumber(sold)}</td>

                        <td>${money(revenue)}</td>

                    </tr>

                `;

                }
            ).join('');

        }

        // =========================================
        // HINH ANH SU KIEN
        // =========================================

        function safeImage(path) {

            const value = String(path || '');

            if (
                /^\/images\/[a-zA-Z0-9_.-]+$/.test(value)
            ) {
                return value;
            }

            if (
                /^[a-zA-Z0-9_.-]+\.(jpg|jpeg|png|webp)$/i
                .test(value)
            ) {
                return '/images/' + value;
            }

            return '';

        }

        function getPoster(event) {

            const info = songImages[event.name] || {};

            return (
                safeImage(event.image) ||
                safeImage(info.image)
            );

        }

        function getSong(event) {

            const info = songImages[event.name] || {};

            return event.song || info.song || 'EVENTPASS X';

        }

        function getArtist(event) {

            const info = songImages[event.name] || {};

            return event.artist || info.artist || 'EVENTPASS X';

        }

        function setupImages(container) {

            if (!container) {
                return;
            }

            container.querySelectorAll('.song-cover')
                .forEach(function(image) {

                    function loaded() {

                        if (image.parentElement) {

                            image.parentElement.classList.add(
                                'has-cover'
                            );

                        }

                    }

                    function failed() {

                        if (image.parentElement) {

                            image.parentElement.classList.remove(
                                'has-cover'
                            );

                        }

                        image.remove();

                    }

                    image.addEventListener('load', loaded);
                    image.addEventListener('error', failed);

                    if (image.complete) {

                        if (image.naturalWidth > 0) {
                            loaded();
                        } else {
                            failed();
                        }

                    }

                });

        }

        // =========================================
        // DANH SACH SU KIEN
        // =========================================

        function eventCard(event, index) {

            const capacity = number(event.capacity);
            const sold = number(event.sold);

            const remaining = Math.max(
                0,
                capacity - sold
            );

            const percent = capacity > 0

                ?
                Math.min(100, sold / capacity * 100)

            : 0;

            const image = getPoster(event);

            let status = 'Đang mở bán';

            if (event.status === 'closed') {

                status = 'Đã đóng bán';

            } else if (
                new Date(event.date).getTime() <= Date.now()
            ) {

                status = 'Đã diễn ra';

            } else if (remaining === 0) {

                status = 'Hết vé';

            }

            const types = Array.isArray(event.ticketTypes) ?
                event.ticketTypes : [];

            const activeTypes = types.filter(
                function(type) {

                    return (
                        type.active !== false &&
                        number(type.capacity) > number(type.sold)
                    );

                }
            );

            const minPrice = activeTypes.length

                ?
                Math.min.apply(
                    null,
                    activeTypes.map(function(type) {
                        return number(type.price);
                    })
                )

            : number(event.price);

            const actions = isAdmin()

            ?
            `

                <div class="event-actions">

                    <button
                        type="button"
                        class="btn primary"
                        data-edit="${escapeHTML(event._id)}"
                    >
                        <i data-lucide="pencil"></i>
                        Chỉnh sửa
                    </button>

                    <button
                        type="button"
                        class="btn danger"
                        data-delete="${escapeHTML(event._id)}"
                    >
                        <i data-lucide="trash-2"></i>
                        Xóa
                    </button>

                </div>

            `

            :
            '';

            return `

            <article class="event-card">

                <div class="poster poster-${index % 12 + 1}">

                    ${image ? `

                        <img
                            class="song-cover"
                            src="${escapeHTML(image)}"
                            alt="${escapeHTML(event.name)}"
                            loading="lazy"
                        >

                    ` : ''}

                    <svg
                        class="poster-flower"
                        viewBox="0 0 100 100"
                    >
                        <use href="#daisy"></use>
                    </svg>

                    <div class="poster-overlay"></div>

                    <span class="poster-index">
                        ${String(index + 1).padStart(2, '0')}
                    </span>

                    <div class="poster-content">

                        <small>
                            ${escapeHTML(getArtist(event))}
                        </small>

                        <h2>
                            ${escapeHTML(getSong(event))}
                        </h2>

                        <span>EVENTPASS X — LUXE REBEL</span>

                    </div>

                </div>

                <div class="event-body">

                    <div class="event-tags">

                        <span class="status">
                            ${escapeHTML(status)}
                        </span>

                        <span class="tier">

                            ${event.seatingEnabled
                                ? '4 HẠNG VÉ'
                                : escapeHTML(event.tier)}

                        </span>

                    </div>

                    <h3>${escapeHTML(event.name)}</h3>

                    <span class="eyebrow">
                        ${escapeHTML(event.category)}
                    </span>

                    <div class="event-meta">

                        <i data-lucide="map-pin"></i>

                        ${escapeHTML(event.venue)}

                    </div>

                    <div class="event-meta">

                        <i data-lucide="calendar-days"></i>

                        ${escapeHTML(formatDate(event.date))}

                    </div>

                    <p class="event-description">

                        ${escapeHTML(
                            event.description ||
                            'Khám phá trải nghiệm EVENTPASS X.'
                        )}

                    </p>

                    <div class="ticket-progress">

                        <div class="chart-label">

                            <span>Đã bán ${sold} vé</span>

                            <span>Còn ${remaining} vé</span>

                        </div>

                        <div class="chart-track">

                            <div
                                class="chart-fill"
                                style="width:${percent}%"
                            ></div>

                        </div>

                    </div>

                    <small>Giá vé từ</small>

                    <strong class="price">

                        ${money(minPrice)}

                    </strong>

                    ${actions}

                </div>

            </article>

        `;

    }

    async function loadEvents() {

        $('eventList').innerHTML =
            '<div class="empty-state">Đang tải sự kiện...</div>';

        try {

            const data = await api('/events');

            events = asArray(data, 'events');

            renderEvents();

        } catch (error) {

            $('eventList').innerHTML =
                '<div class="empty-state">' +
                escapeHTML(error.message) +
                '</div>';

            toast(error.message, 'error');

        }

    }

    function renderEvents() {

        const search = $('search').value
            .trim()
            .toLowerCase();

        const category = $('category').value;

        const filtered = events.filter(
            function (event) {

                const content = [

                    event.name,
                    event.category,
                    event.venue,
                    event.description,
                    event.tagline,
                    event.theme

                ].join(' ').toLowerCase();

                const matchesSearch =
                    content.includes(search);

                const matchesCategory =

                    category === 'all' ||
                    category === '' ||
                    event.category === category;

                return matchesSearch && matchesCategory;

            }
        );

        $('eventList').innerHTML = filtered.length

            ? filtered.map(eventCard).join('')

            : '<div class="empty-state">Không tìm thấy sự kiện phù hợp.</div>';

        setupImages($('eventList'));

        icons();

    }

    $('search').addEventListener(
        'input',
        renderEvents
    );

    $('category').addEventListener(
        'change',
        renderEvents
    );

    $('refreshEvents').addEventListener(
        'click',
        loadEvents
    );

    // =========================================
    // QUAN LY HANG VE
    // =========================================

    function distributeCapacity(capacity) {

        capacity = Math.max(
            1,
            Math.floor(number(capacity))
        );

        let allocated = 0;

        tierConfig.forEach(function (tier, index) {

            const quantity = index === tierConfig.length - 1

                ? capacity - allocated

                : Math.floor(capacity * tier.ratio);

            allocated += quantity;

            setValue(
                tier.prefix + 'Capacity',
                quantity
            );

        });

        updateTicketCapacity();

    }

    function resetTicketTypes() {

        tierConfig.forEach(function (tier) {

            setValue(tier.prefix + 'Price', tier.price);

            setValue(tier.prefix + 'Sold', 0);

            setChecked(tier.prefix + 'Active', true);

            const capacityInput = $(
                tier.prefix + 'Capacity'
            );

            capacityInput.min = '0';

        });

        distributeCapacity(
            $('eventCapacity').value
        );

    }

    function fillTicketTypes(event) {

        resetTicketTypes();

        const types = Array.isArray(event.ticketTypes)
            ? event.ticketTypes
            : [];

        types.forEach(function (type) {

            const config = tierConfig.find(
                function (item) {
                    return item.name === type.name;
                }
            );

            if (!config) {
                return;
            }

            setValue(
                config.prefix + 'Price',
                type.price
            );

            setValue(
                config.prefix + 'Capacity',
                type.capacity
            );

            setValue(
                config.prefix + 'Sold',
                type.sold
            );

            setChecked(
                config.prefix + 'Active',
                type.active !== false
            );

            $(config.prefix + 'Capacity').min =
                String(number(type.sold));

        });

        updateTicketCapacity();

    }

    function updateTicketCapacity() {

        let total = 0;

        tierConfig.forEach(function (tier) {

            total += number(
                $(tier.prefix + 'Capacity').value
            );

        });

        setText(
            'ticketCapacityTotal',
            formatNumber(total)
        );

        if ($('seatingEnabled').checked) {

            setValue('eventCapacity', total);

        }

        return total;

    }

    function syncSeating() {

        const enabled = $('seatingEnabled').checked;

        $('ticketTypeEditor').hidden = !enabled;

        $('eventPrice').disabled = enabled;
        $('eventTier').disabled = enabled;

        $('eventCapacity').readOnly = enabled;

        if (enabled) {
            updateTicketCapacity();
        }

        icons();

    }

    function readTicketTypes() {

        return tierConfig.map(function (tier) {

            const price = Number(
                $(tier.prefix + 'Price').value
            );

            const capacity = Number(
                $(tier.prefix + 'Capacity').value
            );

            const sold = number(
                $(tier.prefix + 'Sold').value
            );

            if (
                !Number.isSafeInteger(price) ||
                price < 0 ||
                $(tier.prefix + 'Price').value === ''
            ) {

                throw new Error(
                    'Giá vé ' + tier.name + ' không hợp lệ.'
                );

            }

            if (
                !Number.isSafeInteger(capacity) ||
                capacity < sold ||
                capacity < 0 ||
                $(tier.prefix + 'Capacity').value === ''
            ) {

                throw new Error(
                    'Sức chứa ' + tier.name +
                    ' không được nhỏ hơn số vé đã bán.'
                );

            }

            return {

                name: tier.name,

                price: price,

                capacity: capacity,

                active: $(
                    tier.prefix + 'Active'
                ).checked

            };

        });

    }

    tierConfig.forEach(function (tier) {

        $(tier.prefix + 'Capacity')
            .addEventListener(
                'input',
                updateTicketCapacity
            );

    });

    $('seatingEnabled').addEventListener(
        'change',
        function () {

            if (editingEvent) {

                this.checked =
                    editingEvent.seatingEnabled === true;

                toast(
                    'Không thể đổi mô hình hạng vé của sự kiện đã tạo.',
                    'error'
                );

            }

            syncSeating();

        }
    );

    // =========================================
    // BO SUNG CAC TRUONG CHI TIET
    // =========================================

    function addDetailField(id, label, type, placeholder) {

        if ($(id)) {
            return;
        }

        const reference = $('eventOverview');

        if (!reference) {
            return;
        }

        const grid = reference.closest('.form-grid');

        if (!grid) {
            return;
        }

        const wrapper = document.createElement('div');

        wrapper.className = 'form-field';

        const labelElement = document.createElement('label');

        labelElement.htmlFor = id;
        labelElement.textContent = label;

        const input = document.createElement('input');

        input.id = id;
        input.type = type || 'text';
        input.placeholder = placeholder || '';

        wrapper.appendChild(labelElement);
        wrapper.appendChild(input);

        grid.appendChild(wrapper);

    }

    function setupDetailFields() {

        addDetailField(
            'eventTheme',
            'Chủ đề sự kiện',
            'text',
            'Hip-hop, nghệ thuật, thời trang'
        );

        addDetailField(
            'eventVenueAddress',
            'Địa chỉ chi tiết',
            'text',
            'Địa chỉ địa điểm tổ chức'
        );

        addDetailField(
            'eventOpeningTime',
            'Giờ mở cổng',
            'time'
        );

        addDetailField(
            'eventEndingTime',
            'Giờ kết thúc',
            'time'
        );

        addDetailField(
            'eventAgeLimit',
            'Quy định độ tuổi',
            'text',
            'Theo quy định của sự kiện'
        );

        addDetailField(
            'eventPaymentPolicy',
            'Chính sách thanh toán',
            'text',
            'Thanh toán giả lập'
        );

    }

    // =========================================
    // TAO VA CHINH SUA SU KIEN
    // =========================================

    function resetEditor() {

        editingEvent = null;

        $('eventForm').reset();

        setValue('eventId', '');

        setValue('eventCapacity', 100);

        setValue('eventPrice', 1800000);

        setValue('eventTier', 'STANDARD');

        setValue('eventStatus', 'open');

        setValue(
            'eventOrganizer',
            'EVENTPASS X ENTERTAINMENT (Giả lập)'
        );

        setValue(
            'eventPaymentPolicy',
            'Thanh toán giả lập, không phát sinh giao dịch thật.'
        );

        setValue(
            'eventAgeLimit',
            'Theo quy định của sự kiện'
        );

        setValue(
            'eventCancellationPolicy',
            'Vé chưa sử dụng có thể hủy trước khi sự kiện diễn ra.'
        );

        const tomorrow = new Date();

        tomorrow.setDate(tomorrow.getDate() + 1);

        tomorrow.setHours(18, 0, 0, 0);

        setValue(
            'eventDate',
            localDate(tomorrow)
        );

        $('seatingEnabled').disabled = false;

        setChecked('seatingEnabled', true);

        resetTicketTypes();

        syncSeating();

        setText(
            'editorTitle',
            'Tạo sự kiện mới'
        );

    }

    function scheduleText(schedule) {

        if (!Array.isArray(schedule)) {
            return '';
        }

        return schedule.map(function (item) {

            return [

                item.time || '',
                item.title || '',
                item.description || ''

            ].join(' | ');

        }).join('\n');

    }

    function faqText(faq) {

        if (!Array.isArray(faq)) {
            return '';
        }

        return faq.map(function (item) {

            return [

                item.question || '',
                item.answer || ''

            ].join(' | ');

        }).join('\n');

    }

    function fillEditor(event) {

        editingEvent = event;

        setValue('eventId', event._id);

        setValue('eventName', event.name);

        setValue('eventCategory', event.category);

        setValue('eventVenue', event.venue);

        setValue('eventDate', localDate(event.date));

        setValue('eventCapacity', event.capacity);

        setValue('eventPrice', event.price);

        setValue('eventTier', event.tier || 'STANDARD');

        setValue('eventStatus', event.status || 'open');

        setValue('eventDescription', event.description);

        setValue('eventImage', event.image);

        setValue('eventSong', event.song);

        setValue('eventArtist', event.artist);

        setValue('eventTagline', event.tagline);

        setValue('eventOrganizer', event.organizer);

        setValue('eventDuration', event.duration);

        setValue('eventTheme', event.theme);

        setValue('eventVenueAddress', event.venueAddress);

        setValue('eventOpeningTime', event.openingTime);

        setValue('eventEndingTime', event.endingTime);

        setValue('eventAgeLimit', event.ageLimit);

        setValue('eventPaymentPolicy', event.paymentPolicy);

        setValue(
            'eventOverview',
            event.fullDescription || event.overview || ''
        );

        setValue(
            'eventHighlights',
            joinLines(event.highlights)
        );

        setValue(
            'eventActivities',
            joinLines(event.activities)
        );

        setValue(
            'eventTags',
            joinCommas(event.tags)
        );

        setValue(
            'eventSchedule',
            scheduleText(event.schedule)
        );

        setValue(
            'eventDressCode',
            event.dressCode
        );

        setValue(
            'eventDressDescription',
            event.dressDescription || ''
        );

        setValue(
            'eventDressColors',
            joinCommas(event.dressColors)
        );

        setValue(
            'eventRules',
            joinLines(event.rules)
        );

        setValue(
            'eventCancellationPolicy',
            event.cancellationPolicy
        );

        setValue(
            'eventNotice',
            event.notice || ''
        );

        setValue(
            'eventFaq',
            faqText(event.faq)
        );

        setValue(
            'eventGallery',
            joinLines(event.gallery)
        );

        setChecked(
            'seatingEnabled',
            event.seatingEnabled === true
        );

        $('seatingEnabled').disabled = true;

        fillTicketTypes(event);

        syncSeating();

        setText(
            'editorTitle',
            'Chỉnh sửa: ' + event.name
        );

    }

    async function editEvent(id) {

        if (!isAdmin() || saving) {
            return;
        }

        try {

            const data = await api(
                '/events/' + encodeURIComponent(id)
            );

            const event = data.event || data;

            showPage('editor', true);

            fillEditor(event);

            icons();

        } catch (error) {

            toast(error.message, 'error');

        }

    }

    function parseSchedule(value) {

        return lines(value).map(function (line) {

            const parts = line.split('|').map(
                function (part) {
                    return part.trim();
                }
            );

            const time = parts[0] || '';
            const title = parts[1] || '';

            const description =
                parts.slice(2).join(' | ');

            if (
                !/^([01]\d|2[0-3]):[0-5]\d$/.test(time) ||
                !title
            ) {

                throw new Error(
                    'Lịch trình không hợp lệ: ' + line
                );

            }

            return {

                time: time,

                title: title,

                description: description

            };

        });

    }

    function parseFaq(value) {

        return lines(value).map(function (line) {

            const separator = line.indexOf('|');

            if (separator < 1) {

                throw new Error(
                    'FAQ phải có dạng: Câu hỏi | Câu trả lời.'
                );

            }

            const question = line
                .slice(0, separator)
                .trim();

            const answer = line
                .slice(separator + 1)
                .trim();

            if (!question || !answer) {

                throw new Error(
                    'Câu hỏi và câu trả lời không được để trống.'
                );

            }

            return {

                question: question,

                answer: answer

            };

        });

    }

    function field(id) {

        const element = $(id);

        return element
            ? String(element.value || '').trim()
            : '';

    }

    function buildEventPayload() {

        const date = new Date(field('eventDate'));

        if (Number.isNaN(date.getTime())) {

            throw new Error(
                'Ngày tổ chức không hợp lệ.'
            );

        }

        const data = {

            name: field('eventName'),

            category: field('eventCategory'),

            venue: field('eventVenue'),

            date: date.toISOString(),

            capacity: Number(field('eventCapacity')),

            price: Number(field('eventPrice')),

            tier: field('eventTier'),

            status: field('eventStatus'),

            description: field('eventDescription'),

            image: field('eventImage'),

            song: field('eventSong'),

            artist: field('eventArtist'),

            tagline: field('eventTagline'),

            theme: field('eventTheme'),

            venueAddress: field('eventVenueAddress'),

            organizer: field('eventOrganizer'),

            duration: field('eventDuration'),

            openingTime: field('eventOpeningTime'),

            endingTime: field('eventEndingTime'),

            ageLimit: field('eventAgeLimit'),

            paymentPolicy: field('eventPaymentPolicy'),

            fullDescription: field('eventOverview'),

            highlights: lines(
                field('eventHighlights')
            ),

            activities: lines(
                field('eventActivities')
            ),

            tags: commas(
                field('eventTags')
            ),

            schedule: parseSchedule(
                field('eventSchedule')
            ),

            dressCode: field('eventDressCode'),

            dressColors: commas(
                field('eventDressColors')
            ),

            rules: lines(
                field('eventRules')
            ),

            cancellationPolicy: field(
                'eventCancellationPolicy'
            ),

            faq: parseFaq(
                field('eventFaq')
            ),

            gallery: lines(
                field('eventGallery')
            ),

            seatingEnabled: $('seatingEnabled').checked

        };

        const dressDescription = field(
            'eventDressDescription'
        );

        if (dressDescription) {

            data.dressCode = [

                data.dressCode,
                dressDescription

            ].filter(Boolean).join('\n');

        }

        const notice = field('eventNotice');

        if (
            notice &&
            !data.rules.includes(notice)
        ) {

            data.rules.push(notice);

        }

        if (
            !data.name ||
            !data.category ||
            !data.venue
        ) {

            throw new Error(
                'Vui lòng nhập tên, thể loại và địa điểm.'
            );

        }

        if (
            !Number.isSafeInteger(data.capacity) ||
            data.capacity < 1
        ) {

            throw new Error(
                'Tổng sức chứa phải là số nguyên lớn hơn 0.'
            );

        }

        if (
            !Number.isSafeInteger(data.price) ||
            data.price < 0
        ) {

            throw new Error(
                'Giá vé không hợp lệ.'
            );

        }

        if (
            !editingEvent &&
            date.getTime() <= Date.now()
        ) {

            throw new Error(
                'Ngày tổ chức phải nằm trong tương lai.'
            );

        }

        if (data.image && !safeImage(data.image)) {

            throw new Error(
                'Hình ảnh phải nằm trong thư mục /images/.'
            );

        }

        if (
            data.gallery.some(function (image) {
                return !safeImage(image);
            })
        ) {

            throw new Error(
                'Đường dẫn ảnh thư viện không hợp lệ.'
            );

        }

        data.image = safeImage(data.image);

        data.gallery = data.gallery.map(safeImage);

        return data;

    }

    $('eventForm').addEventListener(
        'submit',
        async function (event) {

            event.preventDefault();

            if (!isAdmin() || saving) {
                return;
            }

            const button = $('saveEventButton');

            let savedEventId = '';
            let basicSaved = false;

            try {

                const data = buildEventPayload();

                const id = field('eventId');

                let ticketTypes = [];

                if (data.seatingEnabled) {

                    ticketTypes = readTicketTypes();

                    const total = ticketTypes.reduce(
                        function (sum, type) {
                            return sum + type.capacity;
                        },
                        0
                    );

                    if (total < 1) {

                        throw new Error(
                            'Tổng số vé phải lớn hơn 0.'
                        );

                    }

                    data.capacity = total;

                    const available = ticketTypes.filter(
                        function (type) {

                            return (
                                type.active &&
                                type.capacity > 0
                            );

                        }
                    );

                    if (available.length) {

                        available.sort(function (a, b) {
                            return a.price - b.price;
                        });

                        data.price = available[0].price;

                        data.tier = available[0].name;

                    }

                }

                saving = true;

                button.disabled = true;

                button.innerHTML =
                    '<i data-lucide="loader-circle"></i> Đang lưu...';

                icons();

                if (id) {

                    savedEventId = id;

                    if (
                        editingEvent &&
                        editingEvent.seatingEnabled
                    ) {

                        // Cap nhat suc chua bang API hang ve.
                        // Khong sua truc tiep capacity o API su kien.

                        delete data.capacity;
                        delete data.price;
                        delete data.tier;

                    }

                    delete data.seatingEnabled;

                    await api(
                        '/events/' + encodeURIComponent(id),
                        {
                            method: 'PUT',
                            body: data
                        }
                    );

                    basicSaved = true;

                } else {

                    const result = await api('/events', {

                        method: 'POST',

                        body: data

                    });

                    const created = result.event || result;

                    savedEventId =
                        created._id || created.id || '';

                    basicSaved = true;

                    if (!savedEventId) {

                        throw new Error(
                            'Sự kiện đã được tạo nhưng chưa nhận được mã sự kiện. Hãy kiểm tra danh sách.'
                        );

                    }

                    setValue('eventId', savedEventId);

                    editingEvent = created;

                }

                if (ticketTypes.length) {

                    await api(

                        '/events/' +
                        encodeURIComponent(savedEventId) +
                        '/ticket-types',

                        {

                            method: 'PUT',

                            body: {
                                ticketTypes: ticketTypes
                            }

                        }

                    );

                }

                saving = false;

                toast(
                    'Đã lưu thông tin sự kiện và hạng vé.'
                );

                showPage('events');

            } catch (error) {

                if (basicSaved) {

                    toast(
                        'Thông tin cơ bản đã lưu. ' +
                        'Cần kiểm tra lại hạng vé: ' +
                        error.message,
                        'error'
                    );

                    if (savedEventId) {

                        try {

                            const result = await api(
                                '/events/' +
                                encodeURIComponent(savedEventId)
                            );

                            editingEvent =
                                result.event || result;

                            setValue(
                                'eventId',
                                savedEventId
                            );

                            $('seatingEnabled').disabled = true;

                        } catch (reloadError) {

                            console.error(reloadError);

                        }

                    }

                } else {

                    toast(error.message, 'error');

                }

            } finally {

                saving = false;

                button.disabled = false;

                button.innerHTML =
                    '<i data-lucide="save"></i> Lưu sự kiện';

                icons();

            }

        }
    );

    // =========================================
    // XOA SU KIEN
    // =========================================

    async function deleteEvent(id) {

        if (!isAdmin() || saving) {
            return;
        }

        const event = events.find(
            function (item) {
                return item._id === id;
            }
        );

        const name = event
            ? event.name
            : 'sự kiện này';

        const confirmed = window.confirm(

            'Bạn có chắc chắn muốn xóa ' +
            name +
            '?\n\nSự kiện đã phát hành vé sẽ không được phép xóa.'

        );

        if (!confirmed) {
            return;
        }

        try {

            await api(
                '/events/' + encodeURIComponent(id),
                {
                    method: 'DELETE'
                }
            );

            toast('Đã xóa sự kiện.');

            if (currentPage === 'dashboard') {

                loadDashboard();

            } else {

                loadEvents();

            }

        } catch (error) {

            toast(error.message, 'error');

        }

    }

    // =========================================
    // QUAN LY KHACH THAM DU
    // =========================================

    function ticketStatus(status) {

        const labels = {

            valid: 'Còn hiệu lực',

            used: 'Đã check-in',

            cancelled: 'Đã hủy'

        };

        return labels[status] || 'Không xác định';

    }

    async function loadGuests() {

        if (!isAdmin()) {
            return;
        }

        const container = $('guestList');

        container.innerHTML =

            '<tr><td colspan="5">Đang tải dữ liệu...</td></tr>';

        try {

            const data = await api('/guests');

            const guests = asArray(data, 'guests');

            container.innerHTML = guests.length

                ? guests.map(function (item) {

                    const customer =
                        item.user || item.customer || {};

                    const event = item.event || {};

                    return `

                        <tr>

                            <td>

                                <strong>

                                    ${escapeHTML(
                                        customer.name ||
                                        item.name ||
                                        'Không xác định'
                                    )}

                                </strong>

                            </td>

                            <td>

                                ${escapeHTML(
                                    customer.email ||
                                    item.email ||
                                    ''
                                )}

                            </td>

                            <td>

                                ${escapeHTML(
                                    event.name ||
                                    item.eventName ||
                                    ''
                                )}

                                <br>

                                <span class="tier">

                                    ${escapeHTML(
                                        item.tier || 'STANDARD'
                                    )}

                                </span>

                            </td>

                            <td>

                                <small>

                                    ${escapeHTML(item.code)}

                                </small>

                            </td>

                            <td>

                                <span class="status">

                                    ${escapeHTML(
                                        ticketStatus(item.status)
                                    )}

                                </span>

                            </td>

                        </tr>

                    `;

                }).join('')

                : '<tr><td colspan="5">Chưa có khách tham dự.</td></tr>';

        } catch (error) {

            container.innerHTML =

                '<tr><td colspan="5">' +
                escapeHTML(error.message) +
                '</td></tr>';

            toast(error.message, 'error');

        }

    }

    // =========================================
    // CHECK-IN VE DIEN TU
    // =========================================

    $('checkinForm').addEventListener(
        'submit',
        async function (event) {

            event.preventDefault();

            if (!canCheckin()) {

                toast(
                    'Bạn không có quyền kiểm tra vé.',
                    'error'
                );

                return;

            }

            const code = field('ticketCode');

            const result = $('scanResult');

            const button = $('checkinForm')
                .querySelector('button[type="submit"]');

            if (!code) {

                toast(
                    'Vui lòng nhập mã vé.',
                    'error'
                );

                return;

            }

            button.disabled = true;

            result.textContent = 'Đang xác thực vé...';

            try {

                const data = await api('/checkin', {

                    method: 'POST',

                    body: {
                        code: code
                    }

                });

                if (data.success === false) {

                    throw new Error(
                        data.message || 'Vé không hợp lệ.'
                    );

                }

                const ticket = data.ticket || data;

                const customer = ticket.user || {};

                const eventInfo = ticket.event || {};

                result.innerHTML = `

                    <div style="color:#9bc8a5">

                        <i data-lucide="check-circle"></i>

                        <h2>CHECK-IN THÀNH CÔNG</h2>

                        <p>

                            ${escapeHTML(
                                data.message ||
                                'Vé hợp lệ và đã được ghi nhận.'
                            )}

                        </p>

                        <p>

                            <strong>Khách hàng:</strong>

                            ${escapeHTML(
                                customer.name ||
                                data.customerName ||
                                'Đã xác thực'
                            )}

                        </p>

                        <p>

                            <strong>Sự kiện:</strong>

                            ${escapeHTML(
                                eventInfo.name ||
                                data.eventName ||
                                ''
                            )}

                        </p>

                        <p>

                            <strong>Hạng vé:</strong>

                            ${escapeHTML(
                                ticket.tier ||
                                data.tier ||
                                ''
                            )}

                        </p>

                        <p>

                            <strong>Khu vực:</strong>

                            ${escapeHTML(
                                ticket.zone ||
                                data.zone ||
                                ''
                            )}

                        </p>

                        <p>

                            <strong>Mã vé:</strong>

                            ${escapeHTML(code)}

                        </p>

                    </div>

                `;

                setValue('ticketCode', '');

                toast('Check-in thành công.');

            } catch (error) {

                result.innerHTML = `

                    <div style="color:#dc7b83">

                        <i data-lucide="shield-alert"></i>

                        <h2>CHECK-IN THẤT BẠI</h2>

                        <p>

                            ${escapeHTML(error.message)}

                        </p>

                    </div>

                `;

                toast(error.message, 'error');

            } finally {

                button.disabled = false;

                if (isAdmin()) {

                    loadCheckinHistory();

                }

                icons();

            }

        }
    );

    // =========================================
    // LICH SU CHECK-IN
    // =========================================

    async function loadCheckinHistory() {

        if (!isAdmin()) {
            return;
        }

        const container = $('checkinHistory');

        if (!container) {
            return;
        }

        try {

            const data = await api('/checkin/history');

            let history = asArray(data, 'history');

            if (!history.length) {

                history = asArray(data, 'logs');

            }

            container.innerHTML = history.length

                ? history.map(function (item) {

                    const event = item.event || {};

                    const staff = item.staff || {};

                    const ticket = item.ticket || {};

                    const success =
                        item.result === 'success';

                    return `

                        <tr>

                            <td>

                                ${escapeHTML(
                                    formatDate(
                                        item.at ||
                                        item.createdAt
                                    )
                                )}

                            </td>

                            <td>

                                ${escapeHTML(
                                    event.name ||
                                    item.eventName ||
                                    ''
                                )}

                            </td>

                            <td>

                                <small>

                                    ${escapeHTML(
                                        ticket.code ||
                                        item.code ||
                                        ''
                                    )}

                                </small>

                            </td>

                            <td>

                                ${escapeHTML(
                                    staff.name ||
                                    item.staffName ||
                                    ''
                                )}

                            </td>

                            <td>

                                <span style="color:${success
                                    ? '#9bc8a5'
                                    : '#dc7b83'}">

                                    ${success
                                        ? 'Thành công'
                                        : 'Thất bại'}

                                </span>

                            </td>

                        </tr>

                    `;

                }).join('')

                : '<tr><td colspan="5">Chưa có lịch sử check-in.</td></tr>';

        } catch (error) {

            container.innerHTML =

                '<tr><td colspan="5">' +
                escapeHTML(error.message) +
                '</td></tr>';

        }

    }

    // =========================================
    // DARK MODE - LIGHT MODE
    // =========================================

    function applyTheme(theme) {

        const light = theme === 'light';

        document.body.classList.toggle(
            'light',
            light
        );

        localStorage.setItem(
            'eventpassTheme',
            light ? 'light' : 'dark'
        );

        $('themeButton').innerHTML = light

            ? '<i data-lucide="moon"></i> Giao diện tối'

            : '<i data-lucide="sun"></i> Giao diện sáng';

        icons();

    }

    $('themeButton').addEventListener(
        'click',
        function () {

            const light =
                document.body.classList.contains('light');

            applyTheme(
                light ? 'dark' : 'light'
            );

        }
    );

    // =========================================
    // MENU
    // =========================================

    $('menuButton').addEventListener(
        'click',
        function () {

            if (window.innerWidth <= 900) {

                document.body.classList.toggle(
                    'sidebar-open'
                );

            } else {

                document.body.classList.toggle(
                    'sidebar-collapsed'
                );

            }

        }
    );

    $('profileButton').addEventListener(
        'click',
        function () {

            showPage('account');

        }
    );

    $('logoutButton').addEventListener(
        'click',
        function () {

            if (saving) {

                toast(
                    'Vui lòng chờ lưu dữ liệu.',
                    'error'
                );

                return;

            }

            if (
                window.confirm(
                    'Bạn có muốn đăng xuất không?'
                )
            ) {

                logout();

            }

        }
    );

    // =========================================
    // XU LY CAC NUT DONG
    // =========================================

    document.addEventListener(
        'click',
        function (event) {

            const button = event.target.closest(
                '[data-page], [data-edit], [data-delete]'
            );

            if (!button) {
                return;
            }

            if (button.dataset.page) {

                event.preventDefault();

                showPage(button.dataset.page);

                return;

            }

            if (button.dataset.edit) {

                editEvent(button.dataset.edit);

                return;

            }

            if (button.dataset.delete) {

                deleteEvent(button.dataset.delete);

            }

        }
    );

    // =========================================
    // KHOI TAO UNG DUNG
    // =========================================

    function init() {

        setupDetailFields();

        const theme =
            localStorage.getItem('eventpassTheme') ||
            'dark';

        applyTheme(theme);

        try {

            const session = sessionStorage.getItem(
                'eventpassUser'
            );

            user = session
                ? JSON.parse(session)
                : null;

        } catch (error) {

            user = null;

            sessionStorage.removeItem(
                'eventpassUser'
            );

        }

        if (user && user.token) {

            showWorkspace();

        } else {

            showLogin();

        }

        icons();

    }

    init();

})();