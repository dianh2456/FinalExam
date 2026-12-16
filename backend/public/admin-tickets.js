(function() {

    'use strict';

    const tiers = [
        { name: 'STANDARD', color: '#6c9276' },
        { name: 'VIP', color: '#9cacc1' },
        { name: 'PREMIUM', color: '#c9a653' },
        { name: 'THE ONE', color: '#b53b49' }
    ];

    let selectedEvent = null;
    let saving = false;

    function getUser() {

        try {

            return JSON.parse(
                sessionStorage.getItem('eventpassUser')
            );

        } catch (error) {

            return null;

        }

    }

    function escapeHTML(value) {

        return String(value == null ? '' : value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');

    }

    function money(value) {

        return Number(value || 0)
            .toLocaleString('vi-VN') + ' đ';

    }

    async function api(path, method, body) {

        const user = getUser();

        if (!user || user.role !== 'admin') {

            throw new Error(
                'Bạn cần đăng nhập tài khoản quản trị viên.'
            );

        }

        const options = {

            method: method || 'GET',

            headers: {

                'Content-Type': 'application/json',

                Authorization: 'Bearer ' + user.token

            },

            cache: 'no-store'

        };

        if (body !== undefined) {

            options.body = JSON.stringify(body);

        }

        const response = await fetch(
            '/api' + path,
            options
        );

        const data = await response.json();

        if (!response.ok || data.success === false) {

            throw new Error(
                data.message ||
                'Lỗi HTTP ' + response.status
            );

        }

        return data;

    }

    function createInterface() {

        if (document.getElementById('adminTicketModal')) {
            return;
        }

        const modal = document.createElement('div');

        modal.id = 'adminTicketModal';

        modal.hidden = true;

        modal.innerHTML = `

            <div class="at-panel">

                <div class="at-header">

                    <div>

                        <span class="at-brand">
                            EVENTPASS X — LUXE REBEL
                        </span>

                        <h1>Quản lý hạng vé</h1>

                        <p id="atEventName"></p>

                    </div>

                    <button
                        type="button"
                        id="atClose"
                        class="at-close"
                    >×</button>

                </div>

                <form id="atForm">

                    <div id="atList"></div>

                    <div class="at-summary">

                        <div>

                            <span>Tổng sức chứa</span>

                            <strong id="atCapacity">0</strong>

                        </div>

                        <div>

                            <span>Đã bán</span>

                            <strong id="atSold">0</strong>

                        </div>

                        <div>

                            <span>Còn lại</span>

                            <strong id="atRemaining">0</strong>

                        </div>

                        <div>

                            <span>Giá trị vé chưa bán theo giá mới</span>

                            <strong id="atRevenue">0 đ</strong>

                        </div>

                    </div>

                    <p id="atMessage" hidden></p>

                    <div class="at-actions">

                        <button
                            type="button"
                            id="atCancel"
                            class="at-secondary"
                        >
                            Đóng
                        </button>

                        <button
                            type="submit"
                            id="atSave"
                            class="at-primary"
                        >
                            Lưu giá vé và sức chứa
                        </button>

                    </div>

                </form>

            </div>

        `;

        document.body.appendChild(modal);

        document.getElementById('atClose')
            .addEventListener('click', closeModal);

        document.getElementById('atCancel')
            .addEventListener('click', closeModal);

        document.getElementById('atForm')
            .addEventListener('input', calculate);

        document.getElementById('atForm')
            .addEventListener('submit', save);

    }

    function message(text, error) {

        const element =
            document.getElementById('atMessage');

        element.textContent = text;

        element.className = error ?
            'at-error' :
            'at-success';

        element.hidden = false;

    }

    function closeModal() {

        if (saving) {
            return;
        }

        document.getElementById(
            'adminTicketModal'
        ).hidden = true;

        document.body.classList.remove(
            'at-modal-open'
        );

        selectedEvent = null;

    }

    function renderTypes() {

        const container =
            document.getElementById('atList');

        const types = selectedEvent.ticketTypes || [];

        container.innerHTML = types.map(
            function(type, index) {

                const config = tiers.find(
                    function(tier) {

                        return tier.name === type.name;

                    }
                ) || { color: '#d5bd85' };

                return `

                    <article
                        class="at-ticket"
                        style="--at-color:${config.color}"
                        data-ticket-index="${index}"
                    >

                        <div class="at-ticket-heading">

                            <div>

                                <h2>
                                    ${escapeHTML(type.name)}
                                </h2>

                                <p>
                                    ${escapeHTML(type.zone)}
                                </p>

                            </div>

                            <label class="at-switch">

                                <input
                                    type="checkbox"
                                    class="at-active"
                                    ${type.active !== false
                                        ? 'checked'
                                        : ''}
                                >

                                Mở bán

                            </label>

                        </div>

                        <div class="at-fields">

                            <label>

                                Giá vé (VNĐ)

                                <input
                                    type="number"
                                    class="at-price"
                                    min="0"
                                    step="1"
                                    value="${Number(type.price)}"
                                    required
                                >

                            </label>

                            <label>

                                Sức chứa

                                <input
                                    type="number"
                                    class="at-capacity"
                                    min="${Number(type.sold || 0)}"
                                    step="1"
                                    value="${Number(type.capacity)}"
                                    required
                                >

                            </label>

                            <label>

                                Đã bán

                                <input
                                    type="number"
                                    class="at-sold"
                                    value="${Number(type.sold || 0)}"
                                    readonly
                                >

                            </label>

                            <label>

                                Còn lại

                                <input
                                    type="number"
                                    class="at-remaining"
                                    value="${Math.max(
                                        0,
                                        type.capacity - type.sold
                                    )}"
                                    readonly
                                >

                            </label>

                        </div>

                    </article>

                `;

            }
        ).join('');

        calculate();

    }

    function calculate() {

        let capacity = 0;
        let sold = 0;
        let revenue = 0;
        let remaining = 0;

        document.querySelectorAll('.at-ticket')
            .forEach(function(card) {

                const price = Number(
                    card.querySelector('.at-price').value
                );

                const quantity = Number(
                    card.querySelector('.at-capacity').value
                );

                const used = Number(
                    card.querySelector('.at-sold').value
                );

                const available = Math.max(
                    0,
                    quantity - used
                );

                card.querySelector(
                    '.at-remaining'
                ).value = available;

                capacity += quantity;
                sold += used;
                remaining += available;

                revenue += available * price;

            });

        document.getElementById(
            'atCapacity'
        ).textContent = capacity.toLocaleString('vi-VN');

        document.getElementById(
            'atSold'
        ).textContent = sold.toLocaleString('vi-VN');

        document.getElementById(
            'atRemaining'
        ).textContent = remaining.toLocaleString('vi-VN');

        document.getElementById(
            'atRevenue'
        ).textContent = money(revenue);

    }

    async function openModal(id) {

        if (saving) {
            return;
        }

        createInterface();

        document.getElementById(
            'adminTicketModal'
        ).hidden = false;

        document.body.classList.add(
            'at-modal-open'
        );

        document.getElementById(
            'atMessage'
        ).hidden = true;

        document.getElementById(
            'atSave'
        ).disabled = true;

        document.getElementById(
            'atList'
        ).textContent = 'Đang tải dữ liệu...';

        selectedEvent = null;

        try {

            const result = await api(
                '/events/' + encodeURIComponent(id)
            );

            selectedEvent = result.event || result;

            document.getElementById(
                'atEventName'
            ).textContent = selectedEvent.name;

            if (!selectedEvent.seatingEnabled ||
                !Array.isArray(selectedEvent.ticketTypes) ||
                !selectedEvent.ticketTypes.length
            ) {

                throw new Error(
                    'Sự kiện chưa được nâng cấp lên hệ thống nhiều hạng vé.'
                );

            }

            renderTypes();

            document.getElementById(
                'atSave'
            ).disabled = false;

        } catch (error) {

            document.getElementById(
                'atList'
            ).textContent = '';

            message(error.message, true);

        }

    }

    async function save(event) {

        event.preventDefault();

        if (!selectedEvent || saving) {
            return;
        }

        const button =
            document.getElementById('atSave');

        try {

            const ticketTypes = [];

            document.querySelectorAll('.at-ticket')
                .forEach(function(card) {

                    const index = Number(
                        card.dataset.ticketIndex
                    );

                    const original =
                        selectedEvent.ticketTypes[index];

                    const priceInput =
                        card.querySelector('.at-price');

                    const capacityInput =
                        card.querySelector('.at-capacity');

                    const price = Number(priceInput.value);

                    const capacity = Number(
                        capacityInput.value
                    );

                    const sold = Number(original.sold || 0);

                    if (
                        priceInput.value === '' ||
                        !Number.isSafeInteger(price) ||
                        price < 0
                    ) {

                        throw new Error(
                            'Giá vé ' +
                            original.name +
                            ' không hợp lệ.'
                        );

                    }

                    if (
                        capacityInput.value === '' ||
                        !Number.isSafeInteger(capacity) ||
                        capacity < sold ||
                        capacity < 0
                    ) {

                        throw new Error(
                            'Sức chứa ' +
                            original.name +
                            ' không được nhỏ hơn ' +
                            sold +
                            ' vé đã bán.'
                        );

                    }

                    ticketTypes.push({

                        name: original.name,

                        price: price,

                        capacity: capacity,

                        active: card.querySelector(
                            '.at-active'
                        ).checked

                    });

                });

            const total = ticketTypes.reduce(
                function(sum, type) {

                    return sum + type.capacity;

                },
                0
            );

            if (total < 1) {

                throw new Error(
                    'Tổng sức chứa phải lớn hơn 0.'
                );

            }

            saving = true;

            button.disabled = true;

            button.textContent = 'Đang lưu...';

            const result = await api(

                '/events/' +
                encodeURIComponent(selectedEvent._id) +
                '/ticket-types',

                'PUT',

                { ticketTypes: ticketTypes }

            );

            const refreshed = await api(
                '/events/' +
                encodeURIComponent(selectedEvent._id)
            );

            selectedEvent = refreshed.event || refreshed;

            renderTypes();

            message(
                result.message ||
                'Đã cập nhật giá vé và sức chứa thành công!',
                false
            );

            const refresh =
                document.getElementById('refreshEvents');

            if (refresh) {

                refresh.click();

            }

        } catch (error) {

            message(error.message, true);

        } finally {

            saving = false;

            button.disabled = false;

            button.textContent =
                'Lưu giá vé và sức chứa';

        }

    }

    function addButtons() {

        const user = getUser();

        if (!user || user.role !== 'admin') {
            return;
        }

        document.querySelectorAll('button[data-edit]')
            .forEach(function(editButton) {

                const parent = editButton.parentElement;

                if (!parent ||
                    parent.querySelector('[data-admin-ticket]')
                ) {

                    return;

                }

                const button = document.createElement(
                    'button'
                );

                button.type = 'button';

                button.className = 'at-manage-button';

                button.dataset.adminTicket =
                    editButton.dataset.edit;

                button.textContent = 'Quản lý hạng vé';

                parent.appendChild(button);

            });

    }

    function init() {

        createInterface();

        addButtons();

        const observer = new MutationObserver(
            addButtons
        );

        observer.observe(document.body, {

            childList: true,

            subtree: true

        });

        document.addEventListener(
            'click',
            function(event) {

                const button = event.target.closest(
                    '[data-admin-ticket]'
                );

                if (!button) {
                    return;
                }

                openModal(
                    button.dataset.adminTicket
                );

            }
        );

        document.addEventListener(
            'keydown',
            function(event) {

                if (event.key === 'Escape') {

                    closeModal();

                }

            }
        );

    }

    if (document.readyState === 'loading') {

        document.addEventListener(
            'DOMContentLoaded',
            init
        );

    } else {

        init();

    }

})();