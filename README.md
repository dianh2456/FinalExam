# EVENTPASS X — LUXE REBEL

## HỆ THỐNG QUẢN LÝ SỰ KIỆN VÀ VÉ ĐIỆN TỬ

> LIVE DIFFERENTLY — NO LABEL. NO LIMIT. NO RULES.

![NodeJS](https://img.shields.io/badge/NodeJS-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)
![React Native](https://img.shields.io/badge/Mobile-React%20Native-blue)
![Expo](https://img.shields.io/badge/Expo-Android-black)
![REST API](https://img.shields.io/badge/REST_API-17-orange)
![Render](https://img.shields.io/badge/Hosting-Render-purple)

## 1. Thông tin sinh viên

| Nội dung | Thông tin |
|---|---|
| Sinh viên | Nguyễn Lê Duy Anh |
| Lớp | CD-CNTT18A |
| Mã sinh viên | CD-CNTT18A03 |
| Chủ đề | 33 – Event Ticket |
| Tên dự án | EVENTPASS X |
| Phiên bản | LUXE REBEL |
| Môn học | NodeJS và React Native |
| Năm thực hiện | 2026 |

## 2. Liên kết dự án

| Nội dung | Liên kết |
|---|---|
| GitHub | [FinalExam](https://github.com/dianh2456/FinalExam) |
| Website | [EVENTPASS X](https://eventpass-x.onrender.com) |
| REST API | [API Server](https://eventpass-x.onrender.com/api) |
| Kiểm tra máy chủ | [API Health](https://eventpass-x.onrender.com/api/health) |
| Expo | [EventPassX](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x) |
| EAS Build | [Android Build](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x/builds/9f65909b-0267-49c2-9d00-9a35015903ae) |
| APK Android | [Tải EventPassX.apk](https://drive.google.com/file/d/1slFQF_zuxJ6Mto5JjaGV0HEMz1BpUfIl/view) |
| Postman | [Postman Collection](postman/EventPassX.postman_collection.json) |
| Tài liệu phân tích | [DOC.md](DOC.md) |
| Video demo | Bổ sung sau |

## 3. Giới thiệu dự án

EVENTPASS X là hệ thống quản lý sự kiện và vé điện tử
được xây dựng trên hai nền tảng Website và Android.

Website hỗ trợ quản trị viên quản lý sự kiện, hạng vé,
sức chứa, khách tham dự, check-in và thống kê doanh thu.

Ứng dụng Android hỗ trợ khách hàng khám phá sự kiện,
đăng ký vé, quản lý ví điện tử, xem lịch sự kiện và
xuất trình mã QR.

Hai nền tảng sử dụng chung REST API, MongoDB Atlas
và hệ thống tài khoản.

Dự án lấy cảm hứng từ phong cách Luxury Streetwear,
âm nhạc, thời trang và nghệ thuật đường phố.

Toàn bộ sự kiện và thanh toán đều là dữ liệu giả lập
phục vụ học tập, không phát sinh giao dịch thật.

## 4. Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Backend | NodeJS, ExpressJS |
| Database | MongoDB, Mongoose, MongoDB Atlas |
| Website | HTML, CSS, JavaScript, EJS |
| Mobile | React Native, Expo |
| Xác thực | JWT |
| Mã hóa mật khẩu | bcryptjs |
| Mã QR | react-native-qrcode-svg |
| Camera | expo-camera |
| Kiểm thử API | Postman |
| Hosting | Render |
| Build Android | Expo EAS Build |
| Quản lý mã nguồn | GitHub |

## 5. Kiến trúc hệ thống

```mermaid
flowchart TD
    A[Website quản trị] --> C[REST API]
    B[Ứng dụng Android] --> C
    D[Website khách hàng] --> C
    C --> E[NodeJS - Express]
    E --> F[Middleware xác thực và phân quyền]
    F --> G[Controllers]
    G --> H[Mongoose Models]
    H --> I[(MongoDB Atlas)]
```

## 6. Vai trò người dùng

### ADMIN – Quản trị viên

- Quản lý danh sách sự kiện.
- Thêm, sửa, xóa sự kiện theo điều kiện nghiệp vụ.
- Quản lý hạng vé và sức chứa.
- Quản lý khách tham dự.
- Kiểm tra vé và xác nhận check-in.
- Xem lịch sử check-in.
- Thống kê số lượng vé và doanh thu giả lập.

### STAFF – Nhân viên

- Đăng nhập hệ thống.
- Kiểm tra mã vé.
- Quét mã QR.
- Xác nhận khách tham dự.
- Ngăn sử dụng lại vé đã check-in.

### CUSTOMER – Khách hàng

- Đăng ký và đăng nhập tài khoản.
- Khám phá sự kiện.
- Xem thông tin chi tiết.
- Đăng ký nhận vé điện tử.
- Xem ví vé QR.
- Hủy vé theo điều kiện.
- Xem lịch sự kiện.
- Xem thông tin tài khoản.

## 7. Hệ thống hạng vé

| Hạng vé | Khu vực | Giá tham khảo |
|---|---|---:|
| STANDARD | Phổ thông | 1.800.000 VNĐ |
| VIP | Ưu tiên | 3.500.000 VNĐ |
| PREMIUM | Gần sân khấu | 6.500.000 VNĐ |
| THE ONE | Đặc biệt | 12.500.000 VNĐ |

Giá và sức chứa có thể thay đổi theo từng sự kiện.
Không thực hiện thanh toán thật.

## 8. Các trang Website

| STT | Trang chức năng |
|---:|---|
| 1 | Tổng quan Dashboard |
| 2 | Quản lý sự kiện |
| 3 | Tạo và chỉnh sửa sự kiện |
| 4 | Quản lý khách tham dự |
| 5 | Kiểm tra vé và check-in |
| 6 | Quản lý tài khoản |
| 7 | Khám phá sự kiện dành cho khách hàng |
| 8 | Ví vé điện tử |

Trang đăng nhập và đăng ký là các trang bổ sung.

## 9. Các màn hình Mobile

| STT | Màn hình |
|---:|---|
| 1 | Đăng nhập |
| 2 | Đăng ký tài khoản |
| 3 | Trang chủ khám phá sự kiện |
| 4 | Chi tiết sự kiện |
| 5 | Đăng ký nhận vé |
| 6 | Ví điện tử và mã QR |
| 7 | Lịch sự kiện |
| 8 | Thông tin cá nhân |
| 9 | Kiểm tra vé và camera QR |

Ứng dụng sử dụng component, props, state, hooks
và điều hướng giữa các màn hình.

## 10. Cơ sở dữ liệu

Tên cơ sở dữ liệu: EventPassX.

| Collection | Chức năng |
|---|---|
| users | Quản lý tài khoản và vai trò |
| events | Quản lý sự kiện, hạng vé và sức chứa |
| tickets | Quản lý vé điện tử |
| logs | Lưu nhật ký kiểm tra vé |
| waitlists | Mô hình dữ liệu danh sách chờ |
| notifications | Mô hình dữ liệu thông báo |

Ba collection nghiệp vụ chính là events, tickets và logs.

Waitlists và notifications là các mô hình mở rộng,
chưa được triển khai đầy đủ thành chức năng người dùng.

## 11. Danh sách 17 REST API

Base URL:

https://eventpass-x.onrender.com/api

| STT | Method | Endpoint | Quyền |
|---:|---|---|---|
| 1 | GET | /health | Công khai |
| 2 | POST | /auth/register | Công khai |
| 3 | POST | /auth/login | Công khai |
| 4 | GET | /events | Công khai |
| 5 | GET | /events/:id | Công khai |
| 6 | GET | /events/:id/ticket-types | Công khai |
| 7 | POST | /events | Admin |
| 8 | PUT | /events/:id | Admin |
| 9 | PUT | /events/:id/ticket-types | Admin |
| 10 | POST | /events/:id/book | Customer |
| 11 | GET | /tickets | Đã đăng nhập |
| 12 | PUT | /tickets/:id/cancel | Customer |
| 13 | POST | /checkin | Admin, Staff |
| 14 | GET | /checkin/history | Admin |
| 15 | GET | /stats | Admin |
| 16 | GET | /guests | Admin |
| 17 | DELETE | /events/:id | Admin |

## 12. Cấu trúc mã nguồn

```text
FinalExam/
├── backend/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── public/
│   │   └── images/
│   ├── views/
│   ├── server.js
│   ├── seed.js
│   ├── package.json
│   ├── package-lock.json
│   └── .env.example
├── mobile/
│   ├── App.js
│   ├── config.js
│   ├── app.json
│   ├── eas.json
│   ├── package.json
│   └── package-lock.json
├── postman/
│   └── EventPassX.postman_collection.json
├── screenshots/
├── .gitignore
├── DOC.md
└── README.md
```

## 13. Hướng dẫn cài đặt

### 13.1. Tải mã nguồn

```bash
git clone https://github.com/dianh2456/FinalExam.git
cd FinalExam
```

### 13.2. Chạy Backend

```bash
cd backend
npm ci
```

Tạo file .env dựa trên .env.example:

```env
PORT=3000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
ADMIN_PASSWORD=YOUR_ADMIN_PASSWORD
```

Cấu hình thông tin MongoDB Atlas thực tế trước khi chạy.

```bash
npm start
```

Website cục bộ:

http://localhost:3000

Kiểm tra API:

http://localhost:3000/api/health

Chỉ chạy seed.js khi cần khởi tạo cơ sở dữ liệu mới.

### 13.3. Chạy Mobile

Mở Terminal mới tại thư mục FinalExam:

```bash
cd mobile
npm ci
npx expo start
```

Cấu hình mobile/config.js:

```javascript
export const API =
  'https://eventpass-x.onrender.com/api';
```

Sử dụng Expo Go hoặc môi trường Android tương thích.

Để xem giao diện trên trình duyệt:

```bash
npx expo start --web
```

Expo Web dùng để xem giao diện. Một số hộp thoại
xác nhận của React Native có thể không hoạt động
tương đương Android.

### 13.4. Build APK

```bash
cd mobile
npx eas-cli build --platform android --profile preview
```

APK đã được build bằng Expo EAS và tải lên Google Drive.

### 13.5. Cài đặt APK

1. Mở liên kết APK trên điện thoại Android.
2. Tải EventPassX.apk.
3. Cho phép cài đặt từ nguồn phù hợp nếu được yêu cầu.
4. Mở ứng dụng và đăng nhập.

APK không sử dụng để cài trực tiếp trên iPhone.

## 14. Tài khoản kiểm thử

| Vai trò | Email |
|---|---|
| Admin | admin@eventpass.local |
| Staff | staff@eventpass.local |
| Customer | Đăng ký tài khoản mới trên ứng dụng |

Mật khẩu tài khoản demo được cung cấp riêng cho giảng viên.

Không công khai mật khẩu, JWT Token hoặc thông tin
kết nối MongoDB trên GitHub.

## 15. Hướng dẫn kiểm thử Postman

1. Mở Postman.
2. Chọn Import.
3. Import file trong thư mục postman.
4. Cấu hình base_url.
5. Đăng nhập bằng tài khoản phù hợp.
6. Lấy JWT Token.
7. Sử dụng Bearer Token cho API yêu cầu xác thực.
8. Thực hiện các request theo danh sách.

Không lưu mật khẩu hoặc Token thật vào collection công khai.

## 16. Kết quả kiểm thử

| Nội dung | Kết quả |
|---|---|
| Kiểm thử 17 REST API | Đã thực hiện |
| Kết nối MongoDB Atlas | Thành công |
| API Health trên Render | 200 OK |
| Truy cập API không có Token | 401 Unauthorized |
| Customer truy cập API Admin | 403 Forbidden |
| Tạo sự kiện trên Website | Thành công |
| Hiển thị sự kiện trên Mobile | Thành công |
| Đăng ký vé trên Snack Android | Thành công |
| Website nhận dữ liệu vé từ Mobile | Thành công |
| Tạo APK bằng EAS | Thành công |
| Cài APK trên Android thật | Chưa xác nhận |
| Đăng ký vé trên Expo Web | Còn hạn chế |

### Kiểm thử đồng bộ hai chiều

Ngày kiểm thử: 25/12/2026.

- Admin tạo sự kiện LUXE REBEL 2027 trên Website.
- Sự kiện xuất hiện trên Mobile với 200 vé.
- Giá vé STANDARD là 1.800.000 VNĐ.
- Khách hàng đăng ký vé trên Expo Snack Android.
- Ứng dụng thông báo đăng ký thành công.
- Vé xuất hiện trong ví điện tử.
- Website quản trị hiển thị vé mới trong danh sách khách tham dự.
- Trạng thái vé: Còn hiệu lực.

Kết quả chứng minh Website và Mobile sử dụng chung
REST API và cơ sở dữ liệu MongoDB Atlas.

## 17. Hình ảnh minh chứng

### Ảnh 01 – Kiểm tra API Health

![API Health](screenshots/01-api-health.png)

### Ảnh 02 – Đăng ký tài khoản

![Register](screenshots/02-api-register.png)

### Ảnh 03 – Đăng nhập

![Login](screenshots/03-api-login.png)

### Ảnh 04 – Danh sách sự kiện

![Events](screenshots/04-api-events.png)

### Ảnh 05 – Chi tiết sự kiện

![Event Detail](screenshots/05-api-event-detail.png)

### Ảnh 06 – Danh sách hạng vé

![Ticket Types](screenshots/06-api-ticket-types.png)

### Ảnh 07 – Tạo sự kiện

![Create Event](screenshots/07-api-create-event.png)

### Ảnh 08 – Cập nhật sự kiện

![Update Event](screenshots/08-api-update-event.png)

### Ảnh 09 – Cập nhật hạng vé

![Update Ticket Types](screenshots/09-api-update-ticket-types.png)

### Ảnh 10 – Đăng ký vé

![Book Ticket](screenshots/10-api-book-ticket.png)

### Ảnh 11 – Danh sách vé cá nhân

![My Tickets](screenshots/11-api-my-tickets.png)

### Ảnh 12 – Hủy vé

![Cancel Ticket](screenshots/12-api-cancel-ticket.png)

### Ảnh 13 – Check-in

![Checkin](screenshots/13-api-checkin.png)

### Ảnh 14 – Lịch sử check-in

![Checkin History](screenshots/14-api-checkin-history.png)

### Ảnh 15 – Thống kê

![Statistics](screenshots/15-api-stats.png)

### Ảnh 16 – Khách tham dự

![Guests](screenshots/16-api-guests.png)

### Ảnh 17 – Xóa sự kiện

![Delete Event](screenshots/17-api-delete-event.png)

### Ảnh 18 – MongoDB Local

![MongoDB Local](screenshots/18-mongodb-local.png)

### Ảnh 19 – MongoDB Atlas

![MongoDB Atlas](screenshots/19-mongodb-atlas.png)

### Ảnh 20 – API kết nối Atlas

![Atlas Health](screenshots/20-api-atlas-health.png)

### Ảnh 21 – Triển khai Render

![Render Deploy](screenshots/21-render-deploy-success.png)

### Ảnh 22 – Kiểm tra API trực tuyến

![Render Health](screenshots/22-api-render-health.png)

### Ảnh 23 – Website quản trị

![Dashboard](screenshots/23-website-render-dashboard.png)

### Ảnh 24 – Build APK thành công

![EAS Build](screenshots/24-eas-build-success.png)

### Ảnh 25 – Mobile đăng nhập

![Mobile Login](screenshots/25-mobile-login.png)

### Ảnh 26 – Mobile trang chủ

![Mobile Home](screenshots/26-mobile-home.png)

### Ảnh 27 – Mobile chi tiết sự kiện

![Mobile Detail](screenshots/27-mobile-event-detail.png)

### Ảnh 28 – Mobile đăng ký vé

![Mobile Booking](screenshots/28-mobile-book-ticket.png)

### Ảnh 29 – Đăng ký vé thành công

![Booking Success](screenshots/29-mobile-booking-success.png)

### Ảnh 30 – Danh sách vé và lịch sự kiện

![Mobile Tickets](screenshots/30-mobile-my-tickets.png)

### Ảnh 31 – Vé điện tử QR

![Mobile QR](screenshots/31-mobile-ticket-qr.png)

### Ảnh 32 – Thông tin cá nhân

![Mobile Profile](screenshots/32-mobile-profile.png)

### Ảnh 33 – Giao diện camera kiểm tra vé

![Mobile Scanner](screenshots/33-mobile-staff-scan.png)

### Ảnh 34 – Kết quả check-in

![Mobile Checkin](screenshots/34-mobile-checkin-success.png)

### Ảnh 35 – Postman Collection

![Postman Collection](screenshots/35-postman-collection.png)

### Ảnh 36 – Kiểm thử xác thực 401

![Unauthorized](screenshots/36-api-unauthorized.png)

### Ảnh 37 – Kiểm thử phân quyền 403

![Forbidden](screenshots/37-api-forbidden.png)

### Ảnh 38 – Đồng bộ Website sang Mobile

![Web to Mobile](screenshots/38-sync-web-to-mobile.png)

### Ảnh 39 – Đồng bộ Mobile sang Website

![Mobile to Web](screenshots/39-sync-mobile-to-web.png)

## 18. Video demo

Liên kết video sẽ được bổ sung sau khi hoàn thành quay demo.

Nội dung dự kiến:

- Giới thiệu dự án.
- Trình bày kiến trúc hệ thống.
- Demo Website quản trị.
- Demo REST API.
- Demo MongoDB Atlas.
- Demo ứng dụng Android.
- Demo đồng bộ dữ liệu hai chiều.
- Demo xác thực và phân quyền.
- Giới thiệu APK và kết quả triển khai.

## 19. Hạn chế và hướng phát triển

- Chưa tích hợp thanh toán thật.
- Chưa tích hợp gửi thông báo đẩy hoàn chỉnh.
- Chưa triển khai đầy đủ danh sách chờ.
- Cần kiểm thử APK trên thiết bị Android thật.
- Cần kiểm thử thêm camera quét QR trên thiết bị thật.
- Một số hộp thoại chưa tương thích với Expo Web.
- Cần tăng cường kiểm thử đồng thời và tính nhất quán dữ liệu.
- Cần rà soát các cảnh báo bảo mật của thư viện.

## 20. Kết luận

EVENTPASS X đã xây dựng được hệ thống quản lý sự kiện
và vé điện tử trên Website và React Native.

Hệ thống sử dụng REST API, MongoDB Atlas, xác thực JWT,
phân quyền người dùng và triển khai trực tuyến bằng Render.

Dự án đã kiểm thử thành công xác thực, phân quyền,
đăng ký vé và đồng bộ dữ liệu giữa Website và Mobile.

APK Android đã được tạo bằng Expo EAS Build.

---

**Sinh viên thực hiện: Nguyễn Lê Duy Anh**

**EVENTPASS X © 2026 — LUXE REBEL**

**LIVE DIFFERENTLY.**
