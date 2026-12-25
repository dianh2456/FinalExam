import React, { useState, useEffect, useRef } from 'react';

import {
    View,
    Text,
    TextInput,
    TouchableOpacity,
    ScrollView,
    StyleSheet,
    SafeAreaView,
    Alert,
    StatusBar,
    ActivityIndicator
} from 'react-native';

import {
    CameraView,
    useCameraPermissions
} from 'expo-camera';

import QRCode from 'react-native-qrcode-svg';

import { API } from './config';

const h = React.createElement;

const COLORS = {
    black: '#0A0A0A',
    white: '#F5F3EB',
    yellow: '#FFD42A',
    red: '#E32636',
    gold: '#BDA477',
    silver: '#C0C0C0',
    blue: '#2454E6',
    panel: '#191919'
};

function Button({ label, onPress, danger, disabled }) {
    return h(
        TouchableOpacity, {
            onPress: onPress,
            disabled: disabled,
            style: [
                styles.button,
                danger && styles.danger,
                disabled && { opacity: 0.5 }
            ]
        },
        h(
            Text, {
                style: [
                    styles.buttonText,
                    danger && { color: COLORS.white }
                ]
            },
            label
        )
    );
}

function Field({ value, onChange, placeholder, secret }) {
    return h(TextInput, {
        style: styles.input,
        value: value,
        onChangeText: onChange,
        placeholder: placeholder,
        placeholderTextColor: '#888888',
        autoCapitalize: 'none',
        secureTextEntry: Boolean(secret)
    });
}

function Title({ children }) {
    return h(Text, { style: styles.title }, children);
}

function Paragraph({ children }) {
    return h(Text, { style: styles.text }, children);
}

function Gold({ children }) {
    return h(Text, { style: styles.gold }, children);
}

function Hero({ title, subtitle }) {
    return h(
        View, { style: styles.hero },

        h(Text, { style: styles.flower }, '✳'),

        h(Text, { style: styles.gold },
            'LUXE REBEL / EST. 2026'),

        h(Text, { style: styles.heroTitle }, title),

        h(Text, { style: styles.text },
            subtitle || 'BREAK THE RULES. OWN THE EXPERIENCE.'),

        h(View, { style: styles.redLine })
    );
}

function money(value) {
    return Number(value || 0).toLocaleString('vi-VN') + ' đ';
}

function formatDate(value) {
    if (!value) {
        return '';
    }

    return new Date(value).toLocaleString('vi-VN');
}

export default function App() {

    const [user, setUser] = useState(null);

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');

    const [register, setRegister] = useState(false);

    const [screen, setScreen] = useState('home');

    const [events, setEvents] = useState([]);
    const [tickets, setTickets] = useState([]);

    const [selected, setSelected] = useState(null);

    const [search, setSearch] = useState('');
    const [category, setCategory] = useState('');

    const [loading, setLoading] = useState(false);

    const [code, setCode] = useState('');
    const [scanResult, setScanResult] = useState('');
    const [locked, setLocked] = useState(false);

    const [permission, requestPermission] =
    useCameraPermissions();

    const scanLock = useRef(false);
    const requestLock = useRef(false);

    async function api(path, method, body) {

        const headers = {
            'Content-Type': 'application/json'
        };

        if (user && user.token) {
            headers.Authorization = 'Bearer ' + user.token;
        }

        const options = {
            method: method || 'GET',
            headers: headers
        };

        if (body) {
            options.body = JSON.stringify(body);
        }

        const response = await fetch(API + path, options);

        const data = await response.json();

        if (!response.ok) {
            throw new Error(
                data.error || 'Có lỗi xảy ra'
            );
        }

        return data;
    }

    async function run(action) {

        if (requestLock.current) {
            return;
        }

        requestLock.current = true;
        setLoading(true);

        try {
            await action();
        } catch (error) {
            Alert.alert(
                'EVENTPASS X',
                error.message
            );
        } finally {
            requestLock.current = false;
            setLoading(false);
        }
    }

    async function refresh() {

        const eventData = await api('/events');

        const ticketData = await api('/tickets');

        setEvents(eventData);
        setTickets(ticketData);

        setSelected(function(current) {
            if (!current) {
                return null;
            }

            return eventData.find(function(event) {
                return event._id === current._id;
            }) || null;
        });
    }

    useEffect(function() {

        if (user) {
            refresh().catch(function(error) {
                Alert.alert(
                    'Lỗi kết nối',
                    error.message
                );
            });
        }

    }, [user]);

    function authenticate() {

        if (!email.trim() || !password) {
            Alert.alert(
                'Thông báo',
                'Vui lòng nhập email và mật khẩu'
            );

            return;
        }

        if (register && !name.trim()) {
            Alert.alert(
                'Thông báo',
                'Vui lòng nhập họ tên'
            );

            return;
        }

        if (register && password.length < 8) {
            Alert.alert(
                'Thông báo',
                'Mật khẩu tối thiểu 8 ký tự'
            );

            return;
        }

        run(async function() {

            if (register) {

                await api('/auth/register', 'POST', {
                    name: name.trim(),
                    email: email.trim(),
                    password: password
                });

                setRegister(false);
                setPassword('');

                Alert.alert(
                    'Thành công',
                    'Đăng ký tài khoản thành công. Hãy đăng nhập.'
                );

            } else {

                const data = await api(
                    '/auth/login',
                    'POST', {
                        email: email.trim(),
                        password: password
                    }
                );

                setUser(data);
                setPassword('');

                if (data.role === 'staff') {
                    setScreen('scan');
                } else {
                    setScreen('home');
                }
            }
        });
    }

    function bookTicket() {

        if (!selected) {
            return;
        }

        Alert.alert(
            'Đăng ký sự kiện',
            'Bạn muốn nhận vé ' + selected.name + '?', [{
                    text: 'Quay lại',
                    style: 'cancel'
                },
                {
                    text: 'Xác nhận',
                    onPress: function() {

                        run(async function() {

                            await api(
                                '/events/' + selected._id + '/book',
                                'POST'
                            );

                            await refresh();

                            setScreen('wallet');

                            Alert.alert(
                                'Đăng ký thành công',
                                'Vé QR đã được lưu vào ví điện tử.'
                            );
                        });
                    }
                }
            ]
        );
    }

    function cancelTicket(id) {

        Alert.alert(
            'Hủy vé',
            'Bạn có chắc chắn muốn hủy vé?', [{
                    text: 'Không',
                    style: 'cancel'
                },
                {
                    text: 'Hủy vé',
                    style: 'destructive',
                    onPress: function() {

                        run(async function() {

                            await api(
                                '/tickets/' + id + '/cancel',
                                'PUT'
                            );

                            await refresh();

                            Alert.alert(
                                'Thành công',
                                'Vé đã được hủy'
                            );
                        });
                    }
                }
            ]
        );
    }

    function scanTicket(value) {

        if (scanLock.current || requestLock.current) {
            return;
        }

        if (!value || !value.trim()) {
            Alert.alert(
                'Thông báo',
                'Vui lòng nhập mã vé'
            );

            return;
        }

        scanLock.current = true;

        setLocked(true);
        setScanResult('');

        run(async function() {

            try {

                const data = await api(
                    '/checkin',
                    'POST', {
                        code: value.trim()
                    }
                );

                setScanResult(data.message);
                setCode('');

                Alert.alert(
                    'VERIFIED',
                    data.message
                );

            } catch (error) {

                setScanResult(error.message);

                Alert.alert(
                    'VÉ KHÔNG HỢP LỆ',
                    error.message
                );
            }
        });
    }

    function resetScanner() {

        scanLock.current = false;

        setLocked(false);
        setCode('');
        setScanResult('');
    }

    function logout() {

        setUser(null);
        setEmail('');
        setPassword('');
        setName('');
        setRegister(false);
        setEvents([]);
        setTickets([]);
        setSelected(null);
        setSearch('');
        setCategory('');
        setScreen('home');

        resetScanner();
    }

    function renderLogin() {

        return h(
            View,
            null,

            h(Hero, {
                title: 'LIVE DIFFERENTLY.',
                subtitle: 'NO LABEL. NO LIMIT. NO RULES.'
            }),

            h(Gold, null, 'PRIVATE ACCESS'),

            h(
                Title,
                null,
                register ? 'Tạo tài khoản.' : 'Đăng nhập.'
            ),

            register ?
            h(Field, {
                value: name,
                onChange: setName,
                placeholder: 'Họ và tên'
            }) :
            null,

            h(Field, {
                value: email,
                onChange: setEmail,
                placeholder: 'Địa chỉ email'
            }),

            h(Field, {
                value: password,
                onChange: setPassword,
                placeholder: 'Mật khẩu',
                secret: true
            }),

            h(Button, {
                label: loading ?
                    'ĐANG XỬ LÝ...' :
                    register ?
                    'ĐĂNG KÝ' :
                    'ĐĂNG NHẬP',
                onPress: authenticate,
                disabled: loading
            }),

            h(Button, {
                label: register ?
                    'Quay lại đăng nhập' :
                    'Tạo tài khoản mới',
                onPress: function() {
                    setRegister(!register);
                },
                disabled: loading
            }),

            h(
                Paragraph,
                null,
                'Khám phá sự kiện, sở hữu vé điện tử và trải nghiệm văn hóa theo cách riêng của bạn.'
            )
        );
    }

    function renderHome() {

        const filtered = events.filter(function(event) {

            const match = event.name
                .toLowerCase()
                .includes(search.toLowerCase());

            return match &&
                (!category || event.category === category);
        });

        const categories = [
            '',
            'Âm nhạc',
            'Thời trang',
            'Nghệ thuật'
        ];

        const posters = [
            COLORS.yellow,
            COLORS.red,
            COLORS.blue,
            COLORS.gold,
            COLORS.silver
        ];

        return h(
            View,
            null,

            h(Hero, {
                title: 'NO LABEL. NO LIMIT.',
                subtitle: 'THE CULTURE IS YOURS.'
            }),

            h(Gold, null, 'X-DISCOVER'),

            h(
                Title,
                null,
                'Xin chào, ' + user.name
            ),

            h(Field, {
                value: search,
                onChange: setSearch,
                placeholder: 'Tìm kiếm sự kiện...'
            }),

            h(
                ScrollView, {
                    horizontal: true,
                    showsHorizontalScrollIndicator: false
                },

                categories.map(function(item) {

                    const active = category === item;

                    return h(
                        TouchableOpacity, {
                            key: item || 'all',
                            style: [
                                styles.chip,
                                active && styles.activeChip
                            ],
                            onPress: function() {
                                setCategory(item);
                            }
                        },

                        h(
                            Text, {
                                style: {
                                    color: active ?
                                        COLORS.black :
                                        COLORS.white,
                                    fontWeight: 'bold'
                                }
                            },
                            item || 'Tất cả'
                        )
                    );
                })
            ),

            h(
                Title,
                null,
                'Sự kiện nổi bật.'
            ),

            h(Button, {
                label: 'Làm mới dữ liệu',
                onPress: function() {
                    run(refresh);
                },
                disabled: loading
            }),

            filtered.length === 0 ?
            h(
                Paragraph,
                null,
                'Không tìm thấy sự kiện.'
            ) :
            null,

            filtered.map(function(event, index) {

                return h(
                    TouchableOpacity, {
                        key: event._id,
                        style: styles.card,
                        onPress: function() {
                            setSelected(event);
                            setScreen('detail');
                        }
                    },

                    h(
                        View, {
                            style: [
                                styles.poster,
                                {
                                    backgroundColor: posters[index % posters.length]
                                }
                            ]
                        },

                        h(
                            Text, { style: styles.posterNumber },
                            '0' + (index + 1)
                        ),

                        h(
                            Text, { style: styles.posterSymbol },
                            '✳'
                        ),

                        h(
                            Text, { style: styles.posterName },
                            event.name
                        ),

                        h(
                            Text, { style: styles.posterCaption },
                            'EVENTPASS X / LIMITED EDITION'
                        )
                    ),

                    h(
                        Gold,
                        null,
                        event.category + ' / ' + event.tier
                    ),

                    h(
                        Text, { style: styles.heading },
                        event.name
                    ),

                    h(Paragraph, null, event.venue),

                    h(
                        Paragraph,
                        null,
                        formatDate(event.date)
                    ),

                    h(
                        Gold,
                        null,
                        money(event.price)
                    ),

                    h(
                        Paragraph,
                        null,
                        'Còn ' +
                        (event.capacity - event.sold) +
                        ' vé'
                    ),

                    h(
                        Text, { style: styles.link },
                        'KHÁM PHÁ SỰ KIỆN ↗'
                    )
                );
            })
        );
    }

    function renderDetail() {

        if (!selected) {

            return h(
                View,
                null,

                h(Paragraph, null, 'Không tìm thấy sự kiện'),

                h(Button, {
                    label: 'Quay lại',
                    onPress: function() {
                        setScreen('home');
                    }
                })
            );
        }

        const remaining =
            selected.capacity - selected.sold;

        const available =
            remaining > 0 &&
            selected.status === 'open' &&
            new Date(selected.date) > new Date();

        return h(
            View,
            null,

            h(Hero, {
                title: selected.name,
                subtitle: 'X-EXPERIENCE / EXCLUSIVE EVENT'
            }),

            h(
                Gold,
                null,
                selected.category + ' / ' + selected.tier
            ),

            h(Title, null, 'Chi tiết sự kiện.'),

            h(
                Paragraph,
                null,
                selected.description
            ),

            h(
                View, { style: styles.card },

                h(Gold, null, 'ĐỊA ĐIỂM'),

                h(
                    Paragraph,
                    null,
                    selected.venue
                ),

                h(Gold, null, 'THỜI GIAN'),

                h(
                    Paragraph,
                    null,
                    formatDate(selected.date)
                ),

                h(Gold, null, 'SỐ VÉ CÒN LẠI'),

                h(
                    Paragraph,
                    null,
                    String(remaining)
                ),

                h(Gold, null, 'GIÁ VÉ GIẢ LẬP'),

                h(
                    Text, { style: styles.price },
                    money(selected.price)
                )
            ),

            h(
                Paragraph,
                null,
                'Đây là ứng dụng học tập, không thực hiện thanh toán thật.'
            ),

            user.role === 'customer' ?
            h(Button, {
                label: available ?
                    'ĐĂNG KÝ NHẬN VÉ' :
                    'ĐÃ ĐÓNG ĐĂNG KÝ',
                onPress: bookTicket,
                disabled: loading || !available
            }) :
            null,

            h(Button, {
                label: 'Quay lại khám phá',
                onPress: function() {
                    setScreen('home');
                }
            })
        );
    }

    function renderWallet(calendar) {

        const list = tickets.filter(function(ticket) {
            return !calendar ||
                ticket.status !== 'cancelled';
        });

        if (calendar) {

            list.sort(function(a, b) {

                const first = a.event ?
                    a.event.date :
                    0;

                const second = b.event ?
                    b.event.date :
                    0;

                return new Date(first) - new Date(second);
            });
        }

        return h(
            View,
            null,

            h(Hero, {
                title: calendar ?
                    'YOUR NEXT MOVE.' :
                    'THE COLLECTOR.',
                subtitle: calendar ?
                    'X-CALENDAR' :
                    'X-WALLET / DIGITAL COLLECTION'
            }),

            h(
                Title,
                null,
                calendar ? 'Lịch sự kiện.' : 'Ví vé điện tử.'
            ),

            h(
                Paragraph,
                null,
                'Tổng số: ' + list.length
            ),

            h(Button, {
                label: 'Làm mới',
                onPress: function() {
                    run(refresh);
                },
                disabled: loading
            }),

            list.length === 0 ?
            h(
                View, { style: styles.card },

                h(
                    Text, { style: styles.emptyIcon },
                    '✳'
                ),

                h(
                    Paragraph,
                    null,
                    'Bạn chưa có vé sự kiện.'
                ),

                h(Button, {
                    label: 'Khám phá ngay',
                    onPress: function() {
                        setScreen('home');
                    }
                })
            ) :
            null,

            list.map(function(ticket) {

                const event = ticket.event || {};

                let statusText = 'VÉ HỢP LỆ';
                let statusColor = COLORS.yellow;

                if (ticket.status === 'used') {
                    statusText = 'ĐÃ CHECK-IN';
                    statusColor = '#22C55E';
                }

                if (ticket.status === 'cancelled') {
                    statusText = 'ĐÃ HỦY';
                    statusColor = COLORS.red;
                }

                return h(
                    View, {
                        key: ticket._id,
                        style: styles.ticket
                    },

                    h(
                        Gold,
                        null,
                        '✳ EVENTPASS X / DIGITAL PASS'
                    ),

                    h(
                        Text, { style: styles.heading },
                        event.name || 'Sự kiện'
                    ),

                    h(
                        Paragraph,
                        null,
                        event.venue || ''
                    ),

                    h(
                        Paragraph,
                        null,
                        formatDate(event.date)
                    ),

                    h(
                        Gold,
                        null,
                        event.tier || 'STANDARD'
                    ),

                    h(
                        Text, {
                            style: [
                                styles.status,
                                { color: statusColor }
                            ]
                        },
                        statusText
                    ),

                    !calendar &&
                    ticket.status === 'valid' &&
                    ticket.code

                    ?
                    h(
                        View,
                        null,

                        h(
                            View, { style: styles.qr },

                            h(QRCode, {
                                value: ticket.code,
                                size: 180,
                                color: COLORS.black,
                                backgroundColor: '#FFFFFF'
                            })
                        ),

                        h(
                            Text, { style: styles.ticketCode },
                            ticket.code
                        ),

                        h(
                            Paragraph,
                            null,
                            'Xuất trình mã QR cho nhân viên khi tham dự.'
                        ),

                        h(Button, {
                            label: 'Hủy vé',
                            danger: true,
                            disabled: loading ||
                                !event.date ||
                                new Date(event.date) <= new Date(),
                            onPress: function() {
                                cancelTicket(ticket._id);
                            }
                        })
                    )

                    :
                    null,

                    ticket.status === 'used'

                    ?
                    h(
                        View, { style: styles.collector },

                        h(
                            Text, { style: styles.gold },
                            'THE COLLECTOR / ATTENDED'
                        ),

                        h(
                            Paragraph,
                            null,
                            'Kỷ niệm sự kiện đã tham dự.'
                        ),

                        h(
                            Paragraph,
                            null,
                            formatDate(ticket.checkedAt)
                        )
                    )

                    :
                    null
                );
            })
        );
    }

    function renderScanner() {

        if (user.role === 'customer') {
            return h(
                Paragraph,
                null,
                'Bạn không có quyền quét vé.'
            );
        }

        return h(
            View,
            null,

            h(Hero, {
                title: 'X-SCAN.',
                subtitle: 'SECURE ACCESS / STAFF ONLY'
            }),

            h(
                Title,
                null,
                'Kiểm tra vé QR.'
            ),

            permission && permission.granted

            ?
            h(CameraView, {
                style: styles.camera,
                facing: 'back',

                barcodeScannerSettings: {
                    barcodeTypes: ['qr']
                },

                onBarcodeScanned: locked ?
                    undefined :
                    function(result) {
                        scanTicket(result.data);
                    }
            })

            :
            h(Button, {
                label: 'Cho phép sử dụng Camera',
                onPress: requestPermission
            }),

            h(Field, {
                value: code,
                onChange: setCode,
                placeholder: 'Hoặc nhập mã vé thủ công'
            }),

            h(Button, {
                label: 'XÁC THỰC VÉ',
                onPress: function() {
                    scanTicket(code);
                },
                disabled: loading || locked
            }),

            h(Button, {
                label: 'Quét vé tiếp theo',
                onPress: resetScanner,
                disabled: loading
            }),

            scanResult

            ?
            h(
                View, { style: styles.card },

                h(
                    Gold,
                    null,
                    'KẾT QUẢ XÁC THỰC'
                ),

                h(
                    Paragraph,
                    null,
                    scanResult
                )
            )

            :
            null
        );
    }

    function renderProfile() {

        return h(
            View,
            null,

            h(Hero, {
                title: 'YOUR IDENTITY.',
                subtitle: 'X-PROFILE / MEMBER ACCESS'
            }),

            h(
                View, { style: styles.card },

                h(
                    Text, { style: styles.avatar },
                    '✳'
                ),

                h(Gold, null, 'EVENTPASS X MEMBER'),

                h(
                    Text, { style: styles.heading },
                    user.name
                ),

                h(
                    Paragraph,
                    null,
                    user.email
                ),

                h(
                    Gold,
                    null,
                    'ROLE: ' + user.role.toUpperCase()
                )
            ),

            h(
                View, { style: styles.card },

                h(Title, null, 'Bộ sưu tập'),

                h(
                    Paragraph,
                    null,
                    'Tổng vé: ' + tickets.length
                ),

                h(
                    Paragraph,
                    null,
                    'Vé hợp lệ: ' +
                    tickets.filter(function(ticket) {
                        return ticket.status === 'valid';
                    }).length
                ),

                h(
                    Paragraph,
                    null,
                    'Đã tham dự: ' +
                    tickets.filter(function(ticket) {
                        return ticket.status === 'used';
                    }).length
                )
            ),

            h(Button, {
                label: 'ĐĂNG XUẤT',
                danger: true,
                onPress: logout,
                disabled: loading
            })
        );
    }

    function renderScreen() {

        if (!user) {
            return renderLogin();
        }

        switch (screen) {

            case 'detail':
                return renderDetail();

            case 'wallet':
                return renderWallet(false);

            case 'calendar':
                return renderWallet(true);

            case 'scan':
                return renderScanner();

            case 'profile':
                return renderProfile();

            default:
                return renderHome();
        }
    }

    function renderNavigation() {

        if (!user) {
            return null;
        }

        const tabs = [
            ['home', '✳', 'Khám phá'],
            ['wallet', '▣', 'Ví vé'],
            ['calendar', '◫', 'Lịch'],
            ['profile', '◎', 'Cá nhân']
        ];

        if (user.role !== 'customer') {

            tabs.splice(
                3,
                0, ['scan', '⌗', 'Quét QR']
            );
        }

        return h(
            View, { style: styles.navigation },

            tabs.map(function(item) {

                const active =
                    screen === item[0] ||
                    (screen === 'detail' && item[0] === 'home');

                return h(
                    TouchableOpacity, {
                        key: item[0],

                        style: styles.navItem,

                        onPress: function() {
                            setScreen(item[0]);
                        }
                    },

                    h(
                        Text, {
                            style: [
                                styles.navIcon,
                                {
                                    color: active ?
                                        COLORS.yellow :
                                        COLORS.silver
                                }
                            ]
                        },
                        item[1]
                    ),

                    h(
                        Text, {
                            style: [
                                styles.navText,
                                {
                                    color: active ?
                                        COLORS.yellow :
                                        COLORS.silver
                                }
                            ]
                        },
                        item[2]
                    )
                );
            })
        );
    }

    return h(
        SafeAreaView, { style: styles.root },

        h(StatusBar, {
            barStyle: 'light-content',
            backgroundColor: COLORS.black
        }),

        h(
            View, { style: styles.header },

            h(
                Text, { style: styles.brand },
                '✳ EVENTPASS X'
            ),

            h(
                Text, { style: styles.brandSubtitle },
                'L U X E   R E B E L'
            )
        ),

        loading

        ?
        h(ActivityIndicator, {
            size: 'small',
            color: COLORS.yellow
        })

        :
        null,

        h(
            ScrollView, {
                key: screen,
                style: styles.scroll,
                contentContainerStyle: styles.content,
                keyboardShouldPersistTaps: 'handled',
                showsVerticalScrollIndicator: false
            },

            renderScreen(),

            h(
                Text, { style: styles.footer },
                'EVENTPASS X © 2026'
            ),

            h(
                Text, { style: styles.footerSmall },
                'NO LABEL. NO LIMIT. NO RULES.'
            )
        ),

        renderNavigation()
    );
}

const styles = StyleSheet.create({

    root: {
        flex: 1,
        backgroundColor: COLORS.black,
        paddingTop: StatusBar.currentHeight || 0
    },

    header: {
        paddingHorizontal: 20,
        paddingVertical: 18,
        borderBottomWidth: 1,
        borderBottomColor: COLORS.gold
    },

    brand: {
        color: COLORS.white,
        fontSize: 28,
        fontWeight: '900',
        letterSpacing: 1
    },

    brandSubtitle: {
        color: COLORS.gold,
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 6,
        letterSpacing: 3
    },

    scroll: {
        flex: 1
    },

    content: {
        padding: 20,
        paddingBottom: 35
    },

    hero: {
        backgroundColor: COLORS.panel,
        borderWidth: 1,
        borderColor: COLORS.gold,
        padding: 25,
        marginBottom: 20,
        overflow: 'hidden',
        minHeight: 230,
        justifyContent: 'center'
    },

    flower: {
        position: 'absolute',
        right: -35,
        top: -45,
        fontSize: 230,
        color: COLORS.yellow,
        opacity: 0.18
    },

    heroTitle: {
        color: COLORS.white,
        fontSize: 42,
        fontWeight: '900',
        letterSpacing: -2,
        marginVertical: 18
    },

    redLine: {
        height: 5,
        width: 75,
        backgroundColor: COLORS.red,
        marginTop: 20
    },

    gold: {
        color: COLORS.gold,
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1.5,
        marginVertical: 10
    },

    title: {
        color: COLORS.white,
        fontSize: 30,
        fontWeight: 'bold',
        marginVertical: 18
    },

    heading: {
        color: COLORS.white,
        fontSize: 25,
        fontWeight: '900',
        marginVertical: 10
    },

    text: {
        color: COLORS.white,
        fontSize: 15,
        lineHeight: 24,
        marginVertical: 5
    },

    input: {
        backgroundColor: COLORS.panel,
        borderWidth: 1,
        borderColor: '#555555',
        color: COLORS.white,
        padding: 16,
        marginVertical: 9,
        fontSize: 15
    },

    button: {
        backgroundColor: COLORS.yellow,
        padding: 17,
        marginVertical: 8,
        borderRadius: 2
    },

    buttonText: {
        color: COLORS.black,
        textAlign: 'center',
        fontWeight: '900',
        fontSize: 14
    },

    danger: {
        backgroundColor: COLORS.red
    },

    card: {
        backgroundColor: COLORS.panel,
        padding: 18,
        marginVertical: 12,
        borderWidth: 1,
        borderColor: '#383838',
        borderTopWidth: 3,
        borderTopColor: COLORS.gold
    },

    poster: {
        height: 230,
        padding: 18,
        justifyContent: 'center',
        alignItems: 'center',
        overflow: 'hidden'
    },

    posterNumber: {
        position: 'absolute',
        top: 12,
        left: 15,
        fontSize: 15,
        fontWeight: '900',
        color: COLORS.black
    },

    posterSymbol: {
        fontSize: 100,
        fontWeight: '900',
        color: COLORS.black
    },

    posterName: {
        fontSize: 25,
        fontWeight: '900',
        textAlign: 'center',
        color: COLORS.black
    },

    posterCaption: {
        fontSize: 9,
        fontWeight: 'bold',
        letterSpacing: 1,
        marginTop: 12,
        color: COLORS.black
    },

    chip: {
        paddingHorizontal: 18,
        paddingVertical: 12,
        borderWidth: 1,
        borderColor: '#555555',
        marginRight: 10,
        marginVertical: 12
    },

    activeChip: {
        backgroundColor: COLORS.yellow,
        borderColor: COLORS.yellow
    },

    link: {
        color: COLORS.yellow,
        fontSize: 13,
        fontWeight: 'bold',
        marginTop: 15
    },

    price: {
        color: COLORS.yellow,
        fontSize: 32,
        fontWeight: '900'
    },

    ticket: {
        backgroundColor: COLORS.panel,
        padding: 22,
        borderWidth: 1,
        borderColor: COLORS.gold,
        marginVertical: 15
    },

    status: {
        fontSize: 15,
        fontWeight: '900',
        marginVertical: 12
    },

    qr: {
        backgroundColor: '#FFFFFF',
        padding: 20,
        alignSelf: 'center',
        marginVertical: 20,
        borderRadius: 8
    },

    ticketCode: {
        color: COLORS.silver,
        fontSize: 11,
        textAlign: 'center',
        marginBottom: 15
    },

    collector: {
        borderWidth: 1,
        borderColor: COLORS.gold,
        padding: 15,
        marginTop: 15
    },

    camera: {
        height: 340,
        marginVertical: 15,
        borderRadius: 8,
        overflow: 'hidden'
    },

    avatar: {
        fontSize: 90,
        color: COLORS.yellow,
        textAlign: 'center'
    },

    emptyIcon: {
        fontSize: 70,
        color: COLORS.gold,
        textAlign: 'center'
    },

    navigation: {
        flexDirection: 'row',
        backgroundColor: COLORS.panel,
        borderTopWidth: 1,
        borderTopColor: COLORS.gold,
        paddingTop: 12,
        paddingBottom: 18
    },

    navItem: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center'
    },

    navIcon: {
        fontSize: 24,
        fontWeight: 'bold'
    },

    navText: {
        fontSize: 10,
        fontWeight: 'bold',
        marginTop: 5
    },

    footer: {
        color: COLORS.gold,
        textAlign: 'center',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 2,
        marginTop: 35
    },

    footerSmall: {
        color: COLORS.silver,
        fontSize: 9,
        textAlign: 'center',
        letterSpacing: 1,
        marginTop: 8
    }
});