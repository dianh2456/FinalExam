
# EVENTPASS X — LUXE REBEL

> THE ART OF BEING DIFFERENT.
>
> NO LABEL. NO LIMIT. NO RULES.

# HỆ THỐNG QUẢN LÝ SỰ KIỆN VÀ VÉ ĐIỆN TỬ

![NodeJS](https://img.shields.io/badge/NodeJS-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB_Atlas-brightgreen)
![ReactNative](https://img.shields.io/badge/Mobile-React_Native-blue)
![Expo](https://img.shields.io/badge/Expo-SDK_54-black)
![Render](https://img.shields.io/badge/Hosting-Render-purple)
![API](https://img.shields.io/badge/REST_API-17-orange)
![Android](https://img.shields.io/badge/Android-APK-green)

---

## 1. Thông tin sinh viên

| Thông tin | Nội dung |
|---|---|
| Sinh viên | Nguyễn Lê Duy Anh |
| Lớp | CD-CNTT18A |
| Mã sinh viên | CD-CNTT18A03 |
| Chủ đề | 33 - Event Ticket |
| Tên dự án | EVENTPASS X - LUXE REBEL |
| Học phần | NodeJS và React Native |
| Phiên bản | 1.0.0 |
| Năm thực hiện | 2026 |

**Một sinh viên - Một hệ thống - Hai nền tảng.**

---

## 2. Liên kết sản phẩm

| Sản phẩm | Đường dẫn |
|---|---|
| Website trực tuyến | [Truy cập EVENTPASS X](https://eventpass-x.onrender.com) |
| GitHub | [FinalExam](https://github.com/dianh2456/FinalExam) |
| REST API | [API Online](https://eventpass-x.onrender.com/api) |
| API Health | [Kiểm tra hệ thống](https://eventpass-x.onrender.com/api/health) |
| Events API | [Danh sách sự kiện](https://eventpass-x.onrender.com/api/events) |
| Expo Project | [EVENTPASS X Expo](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x) |
| EAS Build | [Android Build](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x/builds/9f65909b-0267-49c2-9d00-9a35015903ae) |
| APK Android | [Tải EventPassX.apk](https://drive.google.com/file/d/1slFQF_zuxJ6Mto5JjaGV0HEMz1BpUfIl/view) |
| Postman | [Postman Collection](postman/EventPassX.postman_collection.json) |
| Tài liệu phân tích | [DOC.md](DOC.md) |
| Hình ảnh minh chứng | [Screenshots](screenshots/) |
| Video Demo | Đang hoàn thiện |

---

## 3. Giới thiệu dự án

EVENTPASS X - LUXE REBEL là hệ thống quản lý sự kiện và vé điện tử được xây dựng trên hai nền tảng Website và ứng dụng di động.

Hệ thống hỗ trợ tổ chức và quản lý các sự kiện âm nhạc, thời trang, nghệ thuật, quản lý hạng vé, đăng ký nhận vé và xác thực khách tham dự bằng mã QR.

Website và Mobile sử dụng chung Backend REST API, cơ sở dữ liệu MongoDB Atlas và hệ thống tài khoản.

Giao diện được thiết kế theo phong cách thời trang đường phố, nghệ thuật graffiti và sự kiện cao cấp, kết hợp màu đen, vàng kim, đỏ và trắng.

Dự án sử dụng dữ liệu giả lập phục vụ học tập, không tổ chức sự kiện thật và không phát sinh giao dịch thanh toán thật.

---

## 4. Mục tiêu dự án

- Xây dựng Backend NodeJS theo mô hình MVC.
- Thiết kế REST API.
- Quản lý dữ liệu bằng MongoDB Atlas.
- Xác thực người dùng bằng JWT.
- Phân quyền ADMIN, STAFF và CUSTOMER.
- Quản lý sự kiện và hạng vé.
- Kiểm soát sức chứa sự kiện.
- Đăng ký nhận vé điện tử.
- Hiển thị mã QR.
- Xác thực vé tham dự.
- Ngăn sử dụng lại vé.
- Thống kê doanh thu giả lập.
- Đồng bộ dữ liệu Website và Mobile.
- Triển khai Website bằng HTTPS.
- Build ứng dụng Android dưới dạng APK.

---

## 5. Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Backend | NodeJS, ExpressJS |
| Frontend Website | HTML, CSS, JavaScript, EJS |
| Mobile | React Native, Expo |
| Database | MongoDB Atlas |
| ODM | Mongoose |
| Kiến trúc | MVC |
| API | REST API, JSON |
| Xác thực | JWT |
| Bảo mật mật khẩu | bcryptjs |
| Camera | expo-camera |
| QR Code | react-native-qrcode-svg |
| Kiểm thử | Postman |
| Hosting | Render |
| Build APK | Expo EAS Build |
| IDE | Visual Studio Code |
| Quản lý mã nguồn | GitHub |

---

## 6. Kiến trúc hệ thống

```mermaid
flowchart TD
    W[Website quản trị và khách hàng]
    M[Mobile React Native Expo]
    A[REST API HTTPS]
    R[Express Routes]
    MW[Middleware JWT và Role]
    C[Controllers]
    MD[Mongoose Models]
    DB[(MongoDB Atlas)]

    W --> A
    M --> A
    A --> R
    R --> MW
    MW --> C
    C --> MD
    MD --> DB
```

Website và Mobile không kết nối trực tiếp với cơ sở dữ liệu mà trao đổi thông qua REST API.

---

## 7. Vai trò người dùng

### 7.1. ADMIN - Quản trị viên

- Đăng nhập hệ thống.
- Xem Dashboard.
- Quản lý danh sách sự kiện.
- Thêm sự kiện.
- Sửa sự kiện.
- Xóa sự kiện theo điều kiện.
- Tìm kiếm và lọc sự kiện.
- Quản lý giá vé.
- Quản lý sức chứa.
- Quản lý các hạng vé.
- Xem danh sách khách tham dự.
- Xác thực vé điện tử.
- Xem lịch sử check-in.
- Thống kê doanh thu giả lập.

### 7.2. STAFF - Nhân viên

- Đăng nhập.
- Xem thông tin sự kiện.
- Mở giao diện X-SCAN.
- Sử dụng camera để quét mã QR.
- Nhập mã vé thủ công.
- Xác thực vé.
- Kiểm tra trạng thái vé.

### 7.3. CUSTOMER - Khách hàng

- Đăng ký tài khoản.
- Đăng nhập.
- Khám phá sự kiện.
- Tìm kiếm sự kiện.
- Lọc danh mục.
- Xem chi tiết sự kiện.
- Đăng ký nhận vé.
- Quản lý ví vé điện tử.
- Hiển thị mã QR.
- Hủy vé hợp lệ.
- Xem lịch sự kiện.
- Xem thông tin cá nhân.
- Đăng xuất.

---

## 8. Bảng phân quyền

| Chức năng | ADMIN | STAFF | CUSTOMER |
|---|:---:|:---:|:---:|
| Đăng nhập | Có | Có | Có |
| Xem sự kiện | Có | Có | Có |
| Thêm sự kiện | Có | Không | Không |
| Sửa sự kiện | Có | Không | Không |
| Xóa sự kiện | Có | Không | Không |
| Quản lý hạng vé | Có | Không | Không |
| Đăng ký nhận vé | Không | Không | Có |
| Hủy vé cá nhân | Không | Không | Có |
| Xác thực QR | Có | Có | Không |
| Xem khách tham dự | Có | Không | Không |
| Lịch sử check-in | Có | Không | Không |
| Thống kê | Có | Không | Không |

---

## 9. Luồng nghiệp vụ

```mermaid
flowchart TD
    A[Admin tạo sự kiện]
    B[Lưu vào MongoDB]
    C[Khách hàng xem sự kiện]
    D[Đăng ký nhận vé]
    E[Kiểm tra sức chứa]
    F[Tạo vé điện tử]
    G[Hiển thị QR]
    H[Admin hoặc Staff xác thực]
    I[Cập nhật trạng thái vé]
    J[Cập nhật Dashboard]

    A --> B --> C --> D --> E
    E --> F --> G --> H --> I --> J
```

### Trạng thái vé

| Trạng thái | Ý nghĩa |
|---|---|
| valid | Vé hợp lệ |
| used | Vé đã sử dụng |
| cancelled | Vé đã hủy |

```mermaid
stateDiagram-v2
    [*] --> valid
    valid --> used: Check-in
    valid --> cancelled: Hủy vé
    used --> [*]
    cancelled --> [*]
```

### Quy tắc nghiệp vụ

- Không đăng ký vượt sức chứa.
- Không đăng ký sự kiện đã đóng hoặc đã diễn ra.
- Mỗi vé có mã duy nhất.
- Không sử dụng lại vé đã check-in.
- Không xác thực vé đã hủy.
- Chỉ chủ sở hữu được hủy vé của mình.
- Không xóa sự kiện có vé liên kết.
- Giá vé được xác định tại Backend.

---

## 10. Danh mục sự kiện mẫu

| STT | Tên sự kiện |
|---|---|
| 01 | BREAK THE RULES |
| 02 | NO LABEL |
| 03 | ART IS CHAOS |
| 04 | REBEL NIGHT |
| 05 | SOLE CULTURE |
| 06 | ZERO LIMIT |
| 07 | DAISY AFTER DARK |
| 08 | CHROME SESSION |
| 09 | IVORY GALLERY |
| 10 | THE DROP |
| 11 | GOLDEN HOUR |
| 12 | PRIVATE SOUND |

Các sự kiện trên là dữ liệu giả lập phục vụ học tập.

---

## 11. Hệ thống hạng vé

| Hạng vé | Giá mẫu | Khu vực |
|---|---:|---|
| STANDARD | 1.800.000 VNĐ | Phổ thông |
| VIP | 3.500.000 VNĐ | Ưu tiên |
| PREMIUM | 6.500.000 VNĐ | Gần sân khấu |
| THE ONE | 12.500.000 VNĐ | Đặc biệt |

Giá vé và sức chứa có thể được điều chỉnh theo từng sự kiện.

Thanh toán trong hệ thống chỉ mang tính giả lập.

---

## 12. Các chức năng Website

| STT | Khu vực chức năng | Nội dung |
|---|---|---|
| 01 | Dashboard | Tổng quan hệ thống |
| 02 | Quản lý sự kiện | Danh sách, tìm kiếm và lọc |
| 03 | Biểu mẫu sự kiện | Thêm và sửa sự kiện |
| 04 | Quản lý hạng vé | Giá và sức chứa |
| 05 | Khách tham dự | Quản lý thông tin vé |
| 06 | Check-in | Xác thực vé |
| 07 | Tài khoản | Thông tin người dùng |
| 08 | Website khách hàng | Khám phá và đăng ký vé |

Các chức năng quản trị được tổ chức thành nhiều khu vực giao diện trong Website.

---

## 13. Các màn hình Mobile

| STT | Màn hình | Chức năng |
|---|---|---|
| 01 | Login | Đăng nhập |
| 02 | X-DISCOVER | Khám phá sự kiện |
| 03 | Event Detail | Chi tiết sự kiện |
| 04 | Booking | Xác nhận đăng ký vé |
| 05 | X-WALLET | Ví vé điện tử |
| 06 | Calendar | Lịch sự kiện |
| 07 | X-PROFILE | Thông tin cá nhân |
| 08 | X-SCAN | Kiểm tra mã QR |

### Điều hướng

```mermaid
flowchart TD
    A[Đăng nhập]
    B[Khám phá]
    C[Chi tiết sự kiện]
    D[Đăng ký vé]
    E[Ví điện tử]
    F[Mã QR]
    G[Lịch]
    H[Cá nhân]
    I[X-SCAN]

    A --> B
    B --> C --> D --> E --> F
    B --> G
    B --> H
    A -->|ADMIN hoặc STAFF| I
```

Ứng dụng sử dụng Component, Props, State và Hooks của React Native.

---

## 14. Cơ sở dữ liệu MongoDB

Tên Database: **EventPassX**

| Collection | Chức năng |
|---|---|
| users | Quản lý tài khoản |
| events | Quản lý sự kiện và hạng vé |
| tickets | Quản lý vé điện tử |
| logs | Lịch sử check-in |
| notifications | Cấu trúc thông báo dự phòng |
| waitlists | Cấu trúc danh sách chờ dự phòng |

Ba collection nghiệp vụ chính là events, tickets và logs.

Notifications và waitlists được chuẩn bị cho việc mở rộng, chưa triển khai đầy đủ chức năng.

### Quan hệ dữ liệu

```mermaid
erDiagram
    USERS ||--o{ TICKETS : owns
    EVENTS ||--o{ TICKETS : contains
    EVENTS ||--o{ TICKET_TYPES : embeds
    TICKETS ||--o{ LOGS : records
    USERS ||--o{ LOGS : verifies
    EVENTS ||--o{ LOGS : relates
```

TICKET_TYPES là dữ liệu nhúng trong collection events.

Chi tiết schema và ràng buộc dữ liệu được trình bày trong [DOC.md](DOC.md).

---

## 15. Danh sách 17 REST API

### Base URL

https://eventpass-x.onrender.com/api

| STT | Method | Endpoint | Chức năng | Quyền |
|---|---|---|---|---|
| 01 | GET | /health | Kiểm tra hệ thống | Public |
| 02 | POST | /auth/register | Đăng ký | Public |
| 03 | POST | /auth/login | Đăng nhập | Public |
| 04 | GET | /events | Danh sách sự kiện | Public |
| 05 | GET | /events/:id | Chi tiết sự kiện | Public |
| 06 | GET | /events/:id/ticket-types | Danh sách hạng vé | Public |
| 07 | POST | /events | Thêm sự kiện | ADMIN |
| 08 | PUT | /events/:id | Sửa sự kiện | ADMIN |
| 09 | PUT | /events/:id/ticket-types | Cập nhật hạng vé | ADMIN |
| 10 | POST | /events/:id/book | Đăng ký vé | CUSTOMER |
| 11 | GET | /tickets | Vé cá nhân | Auth |
| 12 | PUT | /tickets/:id/cancel | Hủy vé | CUSTOMER |
| 13 | POST | /checkin | Xác thực vé | ADMIN/STAFF |
| 14 | GET | /checkin/history | Lịch sử check-in | ADMIN |
| 15 | GET | /stats | Thống kê | ADMIN |
| 16 | GET | /guests | Khách tham dự | ADMIN |
| 17 | DELETE | /events/:id | Xóa sự kiện | ADMIN |

### Authorization

```http
Authorization: Bearer YOUR_JWT_TOKEN
Content-Type: application/json
```

### API Health

```json
{
  "success": true,
  "project": "EVENTPASS X",
  "edition": "LUXE REBEL",
  "database": "Connected",
  "message": "Hệ thống đang hoạt động"
}
```

---

## 16. Cấu trúc mã nguồn

```text
FinalExam/
├── backend/
│   ├── controllers/
│   │   └── api.js
│   ├── middleware/
│   │   └── auth.js
│   ├── models/
│   │   └── index.js
│   ├── routes/
│   │   └── api.js
│   ├── views/
│   │   └── index.ejs
│   ├── public/
│   │   ├── images/
│   │   ├── app.js
│   │   ├── style.css
│   │   ├── customer.html
│   │   ├── customer.js
│   │   ├── customer.css
│   │   ├── register.html
│   │   ├── register.js
│   │   └── register.css
│   ├── .env.example
│   ├── package.json
│   ├── package-lock.json
│   ├── seed.js
│   ├── updateEvents.js
│   ├── updatePrices.js
│   ├── upgrade-tickets.js
│   └── server.js
├── mobile/
│   ├── App.js
│   ├── app.json
│   ├── config.js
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

File APK được lưu riêng trên Google Drive.

---

## 17. Hướng dẫn cài đặt Backend

### Bước 1. Tải mã nguồn

```bash
git clone https://github.com/dianh2456/FinalExam.git
cd FinalExam/backend
```

### Bước 2. Cài thư viện

```bash
npm install
```

### Bước 3. Cấu hình môi trường

Tạo file .env dựa trên .env.example.

```env
PORT=3000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
ADMIN_PASSWORD=YOUR_ADMIN_PASSWORD
```

### Bước 4. Khởi tạo dữ liệu mẫu

Chỉ thực hiện khi sử dụng database thử nghiệm mới.

```bash
node seed.js
```

### Bước 5. Chạy Backend

```bash
npm start
```

Website Local:

http://localhost:3000

API Health Local:

http://localhost:3000/api/health

---

## 18. Hướng dẫn chạy Mobile

Mở Terminal tại thư mục mobile.

```bash
cd FinalExam/mobile
npm install
```

Cấu hình file config.js:

```javascript
export const API = 'https://eventpass-x.onrender.com/api';
```

### Chạy bằng Expo Go

```bash
npx expo start
```

Hoặc:

```bash
npx expo start --tunnel
```

Sử dụng Expo Go có phiên bản SDK tương thích để mở ứng dụng.

### Chạy trên trình duyệt máy tính

Nếu chưa có thư viện hỗ trợ Web:

```bash
npx expo install react-dom react-native-web
```

Khởi động Expo:

```bash
npx expo start --clear
```

Nhấn phím w để mở ứng dụng.

Địa chỉ mặc định:

http://localhost:8081

### Mô phỏng giao diện điện thoại

1. Mở ứng dụng trên Chrome hoặc Cốc Cốc.
2. Nhấn F12.
3. Nhấn Ctrl + Shift + M.
4. Chọn thiết bị Galaxy Z Fold 6 hoặc Samsung Galaxy S20 Ultra.
5. Điều chỉnh tỷ lệ hiển thị.
6. Đăng nhập và kiểm thử chức năng.

Expo Web hỗ trợ kiểm thử giao diện trên trình duyệt, không thay thế kiểm thử APK và camera trên Android thật.

---

## 19. Build và cài đặt Android APK

### Cấu hình EAS

```json
{
  "build": {
    "preview": {
      "distribution": "internal",
      "android": {
        "buildType": "apk"
      }
    }
  }
}
```

### Lệnh Build

```bash
eas build --platform android --profile preview
```

### Kết quả Build

Build Succeeded.

[Xem kết quả EAS Build](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x/builds/9f65909b-0267-49c2-9d00-9a35015903ae)

### Tải ứng dụng

# [DOWNLOAD EVENTPASS X APK](https://drive.google.com/file/d/1slFQF_zuxJ6Mto5JjaGV0HEMz1BpUfIl/view)

Hướng dẫn:

1. Mở liên kết Google Drive trên Android.
2. Tải EventPassX.apk.
3. Mở file APK.
4. Cho phép cài đặt nếu được yêu cầu.
5. Cài đặt ứng dụng.
6. Mở ứng dụng và kết nối Internet.

APK chỉ hỗ trợ Android.

---

## 20. Tài khoản trình diễn

| Vai trò | Email | Mật khẩu |
|---|---|---|
| ADMIN | admin@eventpass.local | Cung cấp khi bảo vệ |
| STAFF | staff@eventpass.local | Cung cấp khi bảo vệ |
| CUSTOMER | Đăng ký tài khoản mới | Theo tài khoản đăng ký |

Không công khai mật khẩu quản trị, JWT hoặc chuỗi kết nối MongoDB trên GitHub.

---

## 21. Hướng dẫn kiểm thử Postman

Tải bộ Collection:

[EventPassX.postman_collection.json](postman/EventPassX.postman_collection.json)

### Các bước thực hiện

1. Mở Postman.
2. Nhấn Import.
3. Chọn file Collection.
4. Kiểm tra biến base_url.
5. Cấu hình tài khoản demo.
6. Đăng nhập để nhận JWT.
7. Thực hiện từng API theo quyền.
8. Kiểm tra HTTP Status và JSON Response.
9. Đối chiếu dữ liệu MongoDB.

### Biến môi trường

| Biến | Ý nghĩa |
|---|---|
| base_url | Địa chỉ REST API |
| admin_token | JWT quản trị viên |
| staff_token | JWT nhân viên |
| customer_token | JWT khách hàng |
| event_id | ID sự kiện |
| test_event_id | ID sự kiện kiểm thử |
| ticket_id | ID vé |
| ticket_code | Mã xác thực vé |

Không chạy các API thay đổi dữ liệu tùy tiện trên hệ thống đang sử dụng.

---

## 22. Triển khai Render

| Cấu hình | Giá trị |
|---|---|
| Service Name | eventpass-x |
| Runtime | Node |
| Branch | main |
| Root Directory | backend |
| Build Command | npm ci |
| Start Command | npm start |
| Database | MongoDB Atlas |
| Hosting | Render Free |

Website:

https://eventpass-x.onrender.com

REST API:

https://eventpass-x.onrender.com/api

Render Free có thể cần thời gian khởi động lại sau một khoảng thời gian không sử dụng.

---

# 23. HÌNH ẢNH MINH CHỨNG

## A. Kiểm thử 17 REST API

### Ảnh 01 - Kiểm tra hệ thống

![API Health](screenshots/01-api-health.png)

### Ảnh 02 - Đăng ký tài khoản

![API Register](screenshots/02-api-register.png)

### Ảnh 03 - Đăng nhập

![API Login](screenshots/03-api-login.png)

### Ảnh 04 - Danh sách sự kiện

![API Events](screenshots/04-api-events.png)

### Ảnh 05 - Chi tiết sự kiện

![API Event Detail](screenshots/05-api-event-detail.png)

### Ảnh 06 - Danh sách hạng vé

![API Ticket Types](screenshots/06-api-ticket-types.png)

### Ảnh 07 - Thêm sự kiện

![API Create Event](screenshots/07-api-create-event.png)

### Ảnh 08 - Cập nhật sự kiện

![API Update Event](screenshots/08-api-update-event.png)

### Ảnh 09 - Cập nhật hạng vé

![API Update Ticket Types](screenshots/09-api-update-ticket-types.png)

### Ảnh 10 - Đăng ký nhận vé

![API Book Ticket](screenshots/10-api-book-ticket.png)

### Ảnh 11 - Danh sách vé cá nhân

![API My Tickets](screenshots/11-api-my-tickets.png)

### Ảnh 12 - Hủy vé

![API Cancel Ticket](screenshots/12-api-cancel-ticket.png)

### Ảnh 13 - Xác thực vé

![API Check-in](screenshots/13-api-checkin.png)

### Ảnh 14 - Lịch sử check-in

![API Check-in History](screenshots/14-api-checkin-history.png)

### Ảnh 15 - Thống kê Dashboard

![API Statistics](screenshots/15-api-stats.png)

### Ảnh 16 - Danh sách khách tham dự

![API Guests](screenshots/16-api-guests.png)

### Ảnh 17 - Xóa sự kiện

![API Delete Event](screenshots/17-api-delete-event.png)

---

## B. MongoDB và triển khai

### Ảnh 18 - MongoDB Local

![MongoDB Local](screenshots/18-mongodb-local.png)

### Ảnh 19 - MongoDB Atlas

![MongoDB Atlas](screenshots/19-mongodb-atlas.png)

### Ảnh 20 - Kiểm tra kết nối Atlas

![Atlas Health](screenshots/20-api-atlas-health.png)

### Ảnh 21 - Triển khai Render thành công

![Render Deploy](screenshots/21-render-deploy-success.png)

### Ảnh 22 - Kiểm tra REST API Online

![Render Health](screenshots/22-api-render-health.png)

### Ảnh 23 - Website Dashboard Online

![Website Dashboard](screenshots/23-website-render-dashboard.png)

### Ảnh 24 - Build Android APK thành công

![EAS Build](screenshots/24-eas-build-success.png)

---

## C. Ứng dụng Mobile

### Ảnh 25 - Giao diện đăng nhập

![Mobile Login](screenshots/25-mobile-login.png)

### Ảnh 26 - Trang chủ

![Mobile Home](screenshots/26-mobile-home.png)

### Ảnh 27 - Chi tiết sự kiện

![Mobile Event Detail](screenshots/27-mobile-event-detail.png)

### Ảnh 28 - Xác nhận đăng ký vé

![Mobile Book Ticket](screenshots/28-mobile-book-ticket.png)

### Ảnh 29 - Đăng ký vé thành công

![Mobile Booking Success](screenshots/29-mobile-booking-success.png)

### Ảnh 30 - Danh sách vé và lịch sự kiện

![Mobile My Tickets](screenshots/30-mobile-my-tickets.png)

### Ảnh 31 - Vé điện tử QR

![Mobile QR Ticket](screenshots/31-mobile-ticket-qr.png)

### Ảnh 32 - Thông tin cá nhân

![Mobile Profile](screenshots/32-mobile-profile.png)

### Ảnh 33 - Giao diện camera X-SCAN

![Mobile Camera](screenshots/33-mobile-staff-scan.png)

### Ảnh 34 - Minh chứng chức năng xác thực vé

![Mobile Check-in](screenshots/34-mobile-checkin-success.png)

---

## D. Postman Collection

### Ảnh 35 - Bộ kiểm thử 17 REST API

![Postman Collection](screenshots/35-postman-collection.png)

---

## 24. Kết quả kiểm thử

| Nội dung | Kết quả |
|---|---|
| API Health | Thành công |
| Đăng ký tài khoản | Thành công |
| Đăng nhập | Thành công |
| Xem sự kiện | Thành công |
| Thêm sự kiện | Thành công |
| Sửa sự kiện | Cần đối chiếu dữ liệu cập nhật |
| Cập nhật hạng vé | Thành công qua API |
| Đăng ký nhận vé | Thành công |
| Hiển thị QR | Thành công |
| Hủy vé | Thành công qua API |
| Xác thực vé | Thành công qua API |
| Lịch sử check-in | Thành công |
| Dashboard | Thành công |
| MongoDB Atlas | Connected |
| Render | Đã triển khai |
| Expo Web | Đã chạy giao diện |
| Camera | Đã mở trên môi trường giả lập |
| EAS Build | Thành công |
| Postman Collection | Đã Import 17 API |
| Cài APK trên Android thật | Cần kiểm thử |
| Quét QR bằng camera thật | Cần kiểm thử |
| Kiểm thử lỗi và phân quyền | Cần bổ sung |
| Đồng bộ hai chiều | Cần nghiệm thu đầy đủ |

---

## 25. Bảo mật hệ thống

- Sử dụng JWT để xác thực.
- Băm mật khẩu bằng bcryptjs.
- Phân quyền tại Backend.
- Kiểm tra quyền sở hữu vé.
- Kiểm tra dữ liệu đầu vào.
- Sử dụng HTTPS.
- Quản lý thông tin bí mật bằng biến môi trường.
- Không tải file .env lên GitHub.
- Không công khai token hoặc mật khẩu quản trị.

---

## 26. Hạn chế và hướng phát triển

### Hạn chế

- Thanh toán chỉ mang tính giả lập.
- Chưa triển khai đầy đủ thông báo và danh sách chờ.
- Chưa xác nhận kiểm thử APK trên thiết bị Android thật.
- Chưa kiểm thử đầy đủ camera thực tế.
- Cần bổ sung các trường hợp kiểm thử lỗi.
- Chức năng Mobile hiện hỗ trợ tạo, đọc và hủy vé; chưa có chỉnh sửa vé độc lập và xóa vật lý.
- Cần cải thiện tính nhất quán khi cập nhật nhiều collection.
- Một số thành phần Mobile còn tập trung trong App.js.

### Hướng phát triển

- Tích hợp thanh toán trực tuyến.
- Bổ sung thông báo sự kiện.
- Hoàn thiện danh sách chờ.
- Phát triển sơ đồ ghế.
- Tăng cường bảo mật.
- Tách các module Mobile.
- Kiểm thử trên nhiều thiết bị.
- Nâng cao hiệu năng hệ thống.

---

## 27. Video Demo

Video trình diễn dự án đang được hoàn thiện.

Nội dung dự kiến:

- Giới thiệu dự án.
- Website quản trị.
- Quản lý sự kiện và hạng vé.
- Website khách hàng.
- Ứng dụng Mobile.
- Đăng ký nhận vé.
- Ví điện tử và QR.
- Xác thực vé.
- Kiểm thử Postman.
- MongoDB Atlas.
- Render.
- APK Android.
- GitHub và tài liệu dự án.

---

## 28. Checklist bàn giao

- [x] Backend NodeJS - Express.
- [x] Mô hình MVC.
- [x] MongoDB Atlas.
- [x] Tối thiểu 3 collection nghiệp vụ.
- [x] 17 REST API.
- [x] Xác thực JWT.
- [x] Phân quyền người dùng.
- [x] Website quản trị.
- [x] Website khách hàng.
- [x] Mobile React Native.
- [x] Vé điện tử QR.
- [x] Giao diện X-SCAN.
- [x] Hosting Render.
- [x] Postman Collection.
- [x] Build APK Android.
- [x] Link APK Google Drive.
- [x] Repository FinalExam.
- [x] README.md.
- [x] DOC.md.
- [ ] Kiểm tra đầy đủ hình ảnh minh chứng.
- [ ] Kiểm thử lỗi và phân quyền bổ sung.
- [ ] Kiểm thử đồng bộ Website và Mobile.
- [ ] Kiểm thử APK trên Android thật.
- [ ] Kiểm thử camera thực tế.
- [ ] Chuẩn bị tài khoản demo.
- [ ] Video Demo.
- [ ] Nộp bài và bảo vệ trực tiếp.

---

## 29. Tài liệu tham khảo

- Tài liệu hướng dẫn dự án kết thúc môn của giảng viên.
- Tài liệu hướng dẫn mẫu Pet Adoption.
- [NodeJS](https://nodejs.org/docs/)
- [ExpressJS](https://expressjs.com/)
- [MongoDB](https://www.mongodb.com/docs/)
- [Mongoose](https://mongoosejs.com/docs/)
- [React Native](https://reactnative.dev/)
- [Expo](https://docs.expo.dev/)
- [Postman](https://learning.postman.com/)
- [Render](https://render.com/docs)

---

## 30. Kết luận

EVENTPASS X - LUXE REBEL là dự án kết thúc môn kết hợp kiến thức NodeJS, Express, MongoDB, REST API và React Native.

Hệ thống cung cấp các chức năng quản lý sự kiện, hạng vé, đăng ký nhận vé điện tử, xác thực QR và thống kê dữ liệu trên hai nền tảng Website và Mobile.

Dự án được triển khai trên Render, sử dụng MongoDB Atlas và đã build thành công ứng dụng Android bằng Expo EAS Build.

Sản phẩm phục vụ mục đích học tập và thực hành lập trình ứng dụng đa nền tảng.

---

# TÁC GIẢ

## NGUYỄN LÊ DUY ANH

**CD-CNTT18A03**

**CHỦ ĐỀ 33 - EVENT TICKET**

# EVENTPASS X — LUXE REBEL

> LIVE DIFFERENTLY.

> BREAK THE RULES. BE YOUR OWN ICON.

> NO LABEL. NO LIMIT. NO RULES.

---

© 2026 EVENTPASS X - LUXE REBEL.

Dự án phục vụ mục đích học tập.
