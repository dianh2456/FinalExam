const form = document.getElementById('registerForm');

const message = document.getElementById('message');

const submitButton = document.getElementById(
    'submitButton'
);

function loadIcons() {
    if (window.lucide) {
        window.lucide.createIcons();
    }
}

function showMessage(text, success) {
    message.textContent = text;

    message.className = success ?
        'message success' :
        'message error';

    message.hidden = false;
}

document.querySelectorAll('.eye-button')
    .forEach(function(button) {

        button.addEventListener('click', function() {
            const input = document.getElementById(
                button.dataset.target
            );

            if (input.type === 'password') {
                input.type = 'text';

                button.innerHTML =
                    '<i data-lucide="eye-off"></i>';

            } else {
                input.type = 'password';

                button.innerHTML =
                    '<i data-lucide="eye"></i>';
            }

            loadIcons();
        });
    });

form.addEventListener('submit', async function(event) {
    event.preventDefault();

    message.hidden = true;

    const data = Object.fromEntries(
        new FormData(form)
    );

    data.name = data.name.trim();
    data.email = data.email.trim().toLowerCase();
    data.phone = data.phone.trim();

    if (data.name.length < 2) {
        showMessage(
            'Vui lòng nhập họ tên hợp lệ',
            false
        );

        return;
    }

    if (!/^0[0-9]{9}$/.test(data.phone)) {
        showMessage(
            'Số điện thoại phải gồm 10 chữ số và bắt đầu bằng 0',
            false
        );

        return;
    }

    if (data.password.length < 8) {
        showMessage(
            'Mật khẩu phải có ít nhất 8 ký tự',
            false
        );

        return;
    }

    if (data.password !== data.confirmPassword) {
        showMessage(
            'Mật khẩu xác nhận không khớp',
            false
        );

        return;
    }

    submitButton.disabled = true;

    submitButton.textContent =
        'Đang tạo tài khoản...';

    try {
        const response = await fetch(
            '/api/auth/register', {
                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify(data)
            }
        );

        const result = await response.json();

        if (!response.ok) {
            throw new Error(
                result.message ||
                result.error ||
                'Đăng ký thất bại'
            );
        }

        showMessage(
            'Đăng ký thành công! Bạn có thể sử dụng tài khoản này trên ứng dụng Android.',
            true
        );

        form.reset();

    } catch (error) {
        showMessage(error.message, false);

    } finally {
        submitButton.disabled = false;

        submitButton.innerHTML =
            'Tạo tài khoản ' +
            '<i data-lucide="arrow-up-right"></i>';

        loadIcons();
    }
});

loadIcons();