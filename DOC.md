# DỰ ÁN CUỐI MÔN
# EVENTPASS X — LUXE REBEL

## HỆ THỐNG QUẢN LÝ SỰ KIỆN VÀ VÉ ĐIỆN TỬ

### NodeJS – Express – MongoDB – REST API
### React Native (Expo) – Website HTML/CSS/JS/EJS

> Một sinh viên – Một hệ thống – Hai nền tảng.

Website dùng để quản trị sự kiện, hạng vé, khách tham dự
và thống kê hoạt động.

Ứng dụng Android hỗ trợ khách hàng khám phá sự kiện,
đăng ký nhận vé điện tử, xem lịch và xuất trình mã QR.

Hai nền tảng sử dụng cùng máy chủ, cùng cơ sở dữ liệu
MongoDB và cùng hệ thống tài khoản.

Hai môn học được đánh giá độc lập.

---

## THÔNG TIN SINH VIÊN

| Nội dung | Thông tin |
|---|---|
| Họ và tên | Nguyễn Lê Duy Anh |
| Lớp | CD-CNTT18A |
| Mã sinh viên | CD-CNTT18A03 |
| Chủ đề | 33 – Event Ticket |
| Tên hệ thống | EVENTPASS X |
| Phiên bản | LUXE REBEL |
| Năm thực hiện | 2026 |

---

# PHẦN 01. PHÂN TÍCH BÀI TOÁN THỰC TẾ

## 1.1. Bối cảnh

Các đơn vị tổ chức sự kiện thường phải quản lý nhiều
chương trình, thông tin khách hàng, số lượng vé,
hạng vé và danh sách khách tham dự.

Nếu sử dụng bảng tính hoặc tin nhắn rời rạc,
người quản lý có thể gặp các vấn đề:

- Khó kiểm soát số lượng vé đã bán.
- Khó cập nhật số lượng vé còn lại.
- Trùng lặp hoặc thất lạc thông tin khách hàng.
- Không kiểm soát được vé đã sử dụng.
- Khó tổng hợp doanh thu.
- Dữ liệu giữa các bộ phận không đồng nhất.

EVENTPASS X được xây dựng nhằm giải quyết các vấn đề
trên thông qua hệ thống quản lý tập trung.

## 1.2. Mục tiêu dự án

- Xây dựng Website quản lý sự kiện.
- Xây dựng ứng dụng Android bằng React Native.
- Xây dựng Backend NodeJS theo mô hình MVC.
- Thiết kế REST API phục vụ hai nền tảng.
- Sử dụng MongoDB để lưu trữ dữ liệu.
- Xác thực và phân quyền người dùng.
- Quản lý số lượng vé theo sức chứa.
- Tạo vé điện tử có mã QR.
- Hỗ trợ kiểm tra và xác nhận khách tham dự.
- Đồng bộ dữ liệu Website và Mobile.
- Triển khai Backend trực tuyến bằng HTTPS.
- Build ứng dụng Android dưới dạng APK.

## 1.3. Đối tượng sử dụng

### Quản trị viên

Quản lý toàn bộ sự kiện, hạng vé, sức chứa,
khách tham dự và thống kê.

### Nhân viên

Kiểm tra tính hợp lệ của vé điện tử,
quét mã QR và xác nhận check-in.

### Khách hàng

Tìm kiếm sự kiện, đăng ký nhận vé,
xem ví điện tử và lịch sự kiện cá nhân.

## 1.4. Lợi ích của hệ thống

- Giảm thao tác quản lý thủ công.
- Hạn chế đăng ký vượt sức chứa.
- Giảm nguy cơ sử dụng lại vé.
- Tập trung dữ liệu trên một máy chủ.
- Hỗ trợ truy cập trên nhiều nền tảng.
- Cung cấp thông tin thống kê cho quản trị viên.

## 1.5. Phạm vi và giới hạn

Dự án sử dụng dữ liệu sự kiện giả lập phục vụ học tập.

Không yêu cầu:

- Thanh toán ngân hàng thật.
- Cổng thanh toán trả phí.
- Phát hành vé thương mại thật.
- Tổ chức sự kiện thực tế.
- Thiết bị quét QR chuyên dụng.
- Dịch vụ bên ngoài có trả phí.

Tên nghệ sĩ, hình ảnh và phong cách nghệ thuật
chỉ được sử dụng làm cảm hứng thiết kế.

EVENTPASS X không phải đơn vị tổ chức sự kiện
chính thức của bất kỳ nghệ sĩ nào.

---

# PHẦN 02. VAI TRÒ, LUỒNG HOẠT ĐỘNG VÀ TRẠNG THÁI

## 2.1. Vai trò và trách nhiệm

| Vai trò | Quyền và trách nhiệm |
|---|---|
| ADMIN | CRUD sự kiện, quản lý hạng vé, sức chứa, khách tham dự, thống kê, kiểm tra vé và xem lịch sử check-in |
| STAFF | Đăng nhập, kiểm tra mã vé và xác nhận check-in |
| CUSTOMER | Đăng ký, đăng nhập, xem sự kiện, đăng ký vé, xem vé QR, hủy vé của mình và xem lịch sự kiện |

## 2.2. Ma trận phân quyền

| Chức năng | Admin | Staff | Customer |
|---|:---:|:---:|:---:|
| Đăng nhập | Có | Có | Có |
| Xem sự kiện | Có | Có | Có |
| Tạo sự kiện | Có | Không | Không |
| Sửa sự kiện | Có | Không | Không |
| Xóa sự kiện | Có | Không | Không |
| Quản lý hạng vé | Có | Không | Không |
| Đăng ký vé | Không | Không | Có |
| Xem vé cá nhân | Có | Có | Có |
| Hủy vé cá nhân | Không | Không | Có |
| Check-in | Có | Có | Không |
| Xem lịch sử check-in | Có | Không | Không |
| Xem thống kê | Có | Không | Không |
| Xem khách tham dự | Có | Không | Không |

## 2.3. Luồng nghiệp vụ chính

```mermaid
flowchart TD
    A[Admin tạo sự kiện] --> B[Lưu sự kiện vào MongoDB]
    B --> C[Khách hàng xem sự kiện trên Mobile]
    C --> D[Khách hàng đăng ký vé]
    D --> E{Kiểm tra sức chứa}
    E -->|Còn vé| F[Tạo vé điện tử]
    E -->|Không đủ vé| G[Thông báo từ chối]
    F --> H[Cập nhật số lượng vé đã bán]
    H --> I[Hiển thị vé trong ví điện tử]
    I --> J[Nhân viên kiểm tra mã QR]
    J --> K{Vé hợp lệ?}
    K -->|Có| L[Check-in thành công]
    K -->|Không| M[Từ chối check-in]
    L --> N[Cập nhật Website quản trị]
```

## 2.4. Nguồn dữ liệu

- Thông tin sự kiện do Admin nhập.
- Thông tin tài khoản do người dùng đăng ký
  hoặc được khởi tạo bằng dữ liệu mẫu.
- Vé điện tử được tạo khi đăng ký thành công.
- Nhật ký check-in được tạo khi kiểm tra vé.
- Thống kê được tổng hợp từ MongoDB.

Mọi thao tác đều thông qua REST API.

Website và Mobile đọc lại dữ liệu từ máy chủ
sau khi thực hiện thao tác.

## 2.5. Trạng thái sự kiện

| Trạng thái | Ý nghĩa |
|---|---|
| open | Sự kiện đang mở đăng ký |
| closed | Sự kiện đã đóng đăng ký |

Các điều kiện hết vé hoặc đã qua ngày tổ chức
được xác định từ sức chứa, số vé đã bán và ngày sự kiện.

## 2.6. Trạng thái vé

| Trạng thái | Ý nghĩa |
|---|---|
| valid | Vé hợp lệ, chưa sử dụng |
| used | Vé đã check-in |
| cancelled | Vé đã hủy |

```mermaid
stateDiagram-v2
    [*] --> valid: Đăng ký thành công
    valid --> used: Check-in
    valid --> cancelled: Hủy vé
    used --> [*]
    cancelled --> [*]
```

## 2.7. Quy tắc chuyển trạng thái

| Từ trạng thái | Sang trạng thái | Điều kiện |
|---|---|---|
| Chưa có vé | valid | Sự kiện còn mở, còn vé và chưa diễn ra |
| valid | used | Admin hoặc Staff xác nhận check-in |
| valid | cancelled | Chủ sở hữu hủy trước khi sự kiện diễn ra |
| used | Không đổi | Không được sử dụng lại hoặc hủy |
| cancelled | Không đổi | Không được check-in |

## 2.8. Quy tắc nghiệp vụ

- Không cho đăng ký vượt sức chứa.
- Không cho đăng ký sự kiện đã đóng.
- Không cho đăng ký sự kiện đã qua ngày tổ chức.
- Số lượng vé đăng ký phải hợp lệ.
- Mỗi vé có một mã định danh riêng.
- Vé đã check-in không được sử dụng lại.
- Vé đã hủy không được check-in.
- Khách hàng chỉ được hủy vé của mình.
- Không xóa sự kiện đã có dữ liệu vé liên kết.
- Mật khẩu được lưu dưới dạng mã băm.
- API quản trị yêu cầu đúng quyền truy cập.

---

# PHẦN 03. DANH SÁCH CHỨC NĂNG VÀ ĐIỀU HƯỚNG

Hai giao diện bổ trợ nhau và sử dụng chung Backend.

## 3.1. Chức năng Website

| Trang chức năng | Vai trò | Nội dung |
|---|---|---|
| Tổng quan | Admin | Thống kê sự kiện, vé, khách hàng và doanh thu |
| Quản lý sự kiện | Admin | Danh sách, tìm kiếm, lọc, chỉnh sửa và xóa |
| Tạo sự kiện | Admin | Nhập thông tin và cấu hình sự kiện |
| Chỉnh sửa sự kiện | Admin | Cập nhật nội dung, giá và hạng vé |
| Khách tham dự | Admin | Xem thông tin khách hàng và trạng thái vé |
| Kiểm tra vé | Admin, Staff | Xác thực mã vé và check-in |
| Tài khoản | Người dùng | Xem thông tin tài khoản |
| Khám phá sự kiện | Customer | Xem danh sách và chi tiết sự kiện |
| Ví điện tử | Customer | Xem vé đã đăng ký và mã QR |

Các mục quản trị được tổ chức thành các màn hình
chức năng trong giao diện Website EJS kết hợp JavaScript.

Đăng nhập và đăng ký là các trang bổ sung.

## 3.2. Chức năng Android

| Màn hình | Chức năng |
|---|---|
| Login | Đăng nhập |
| Register | Đăng ký tài khoản |
| Home | Khám phá danh sách sự kiện |
| EventDetail | Xem thông tin chi tiết |
| Booking | Xác nhận đăng ký vé |
| Wallet | Xem vé điện tử và mã QR |
| Calendar | Xem lịch sự kiện |
| Profile | Xem thông tin tài khoản |
| Scanner | Camera kiểm tra vé và nhập mã vé |

## 3.3. Điều hướng Website

```mermaid
flowchart TD
    A[Đăng nhập] --> B{Vai trò}
    B -->|Admin| C[Dashboard]
    C --> D[Quản lý sự kiện]
    C --> E[Tạo và sửa sự kiện]
    C --> F[Khách tham dự]
    C --> G[Kiểm tra vé]
    C --> H[Tài khoản]
    B -->|Staff| G
    B -->|Customer| I[Khám phá sự kiện]
    I --> J[Chi tiết sự kiện]
    J --> K[Đăng ký vé]
    K --> L[Ví điện tử]
```

## 3.4. Điều hướng Mobile

```mermaid
flowchart TD
    A[Login] --> B{Vai trò}
    A --> R[Register]
    R --> A
    B -->|Customer| C[Home]
    C --> D[Event Detail]
    D --> E[Booking]
    E --> F[Wallet]
    C --> F
    C --> G[Calendar]
    C --> H[Profile]
    B -->|Admin hoặc Staff| I[Scanner]
    I --> J[Kết quả check-in]
    H --> A
```

## 3.5. Thiết kế giao diện

Phong cách thiết kế: LUXE REBEL.

Kết hợp thời trang đường phố, nghệ thuật graffiti,
âm nhạc và phong cách cao cấp.

| Màu sắc | Mã HEX |
|---|---|
| Obsidian Black | #0A0A0A |
| Daisy White | #F5F3EB |
| Rebel Red | #E32636 |
| Daisy Yellow | #FFD42A |
| Champagne Gold | #BDA477 |
| Chrome Silver | #C0C0C0 |
| Electric Blue | #2454E6 |

Nguyên tắc thiết kế:

- Giao diện thống nhất giữa Website và Mobile.
- Nút thao tác rõ ràng.
- Font chữ dễ đọc.
- Phân nhóm thông tin theo chức năng.
- Hiển thị trạng thái vé bằng nhãn.
- Website hỗ trợ giao diện sáng và tối.
- Giao diện thích nghi với kích thước màn hình.

## 3.6. Component, props, state và hooks

Ứng dụng React Native sử dụng:

- Component để tổ chức các phần giao diện.
- Props để truyền dữ liệu và hàm xử lý.
- State để quản lý tài khoản, sự kiện và vé.
- useState để cập nhật trạng thái.
- useEffect để thực hiện các tác vụ tải dữ liệu.
- useRef để quản lý tham chiếu cần thiết.
- Fetch API để giao tiếp với Backend.
- ActivityIndicator để biểu diễn trạng thái tải.
- Alert để thông báo và xác nhận thao tác.
- CameraView để hỗ trợ quét mã QR.

Địa chỉ máy chủ được cấu hình trong mobile/config.js.

---

# PHẦN 04. THIẾT KẾ CƠ SỞ DỮ LIỆU

## 4.1. Tổng quan

Tên cơ sở dữ liệu: EventPassX.

Hệ quản trị: MongoDB Atlas.

| Collection | Vai trò |
|---|---|
| users | Tài khoản và phân quyền |
| events | Sự kiện và hạng vé |
| tickets | Vé điện tử |
| logs | Nhật ký kiểm tra vé |
| waitlists | Mô hình danh sách chờ |
| notifications | Mô hình thông báo |

Events, tickets và logs là ba collection nghiệp vụ chính,
không tính users.

Waitlists và notifications được thiết kế mở rộng,
chưa có đầy đủ REST API và giao diện sử dụng.

## 4.2. Collection users

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã tài khoản |
| name | String | Họ tên |
| email | String | Email duy nhất |
| password | String | Mật khẩu đã băm |
| phone | String | Số điện thoại |
| avatar | String | Ảnh đại diện |
| role | String | admin, staff, customer |
| active | Boolean | Trạng thái hoạt động |
| lastLogin | Date | Lần đăng nhập gần nhất |

## 4.3. Collection events

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã sự kiện |
| name | String | Tên sự kiện |
| category | String | Danh mục |
| description | String | Mô tả ngắn |
| fullDescription | String | Giới thiệu đầy đủ |
| venue | String | Địa điểm |
| venueAddress | String | Địa chỉ chi tiết |
| date | Date | Ngày tổ chức |
| capacity | Number | Tổng sức chứa |
| sold | Number | Số vé đã đăng ký |
| price | Number | Giá vé |
| tier | String | Hạng vé |
| status | String | open hoặc closed |
| image | String | Đường dẫn hình ảnh |
| song | String | Bài hát cảm hứng |
| artist | String | Nghệ sĩ cảm hứng |
| tagline | String | Thông điệp |
| organizer | String | Đơn vị tổ chức |
| theme | String | Chủ đề |
| duration | String | Thời lượng |
| openingTime | String | Giờ mở cổng |
| endingTime | String | Giờ kết thúc |
| dressCode | String | Phong cách trang phục |
| dressColors | Array | Bảng màu |
| highlights | Array | Điểm nổi bật |
| activities | Array | Hoạt động |
| schedule | Array | Lịch trình |
| rules | Array | Quy định |
| faq | Array | Câu hỏi thường gặp |
| gallery | Array | Thư viện ảnh |
| tags | Array | Từ khóa |
| ticketTypes | Array | Danh sách hạng vé |
| seatingEnabled | Boolean | Bật phân chia hạng vé |
| createdBy | ObjectId | Người tạo sự kiện |

## 4.4. Cấu trúc ticketTypes

TicketTypes được nhúng trong collection events.

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã hạng vé |
| name | String | Tên hạng vé |
| zone | String | Khu vực |
| price | Number | Giá |
| capacity | Number | Sức chứa |
| sold | Number | Số vé đã bán |
| color | String | Màu hiển thị |
| description | String | Mô tả |
| benefits | Array | Quyền lợi |
| active | Boolean | Trạng thái sử dụng |

Hạng vé:

- STANDARD.
- VIP.
- PREMIUM.
- THE ONE.

Khi bật phân chia hạng vé, tổng sức chứa các hạng
phải phù hợp với sức chứa của sự kiện.

## 4.5. Collection tickets

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã vé |
| event | ObjectId | Tham chiếu sự kiện |
| user | ObjectId | Tham chiếu khách hàng |
| code | String | Mã vé duy nhất |
| price | Number | Giá tại thời điểm đăng ký |
| tier | String | Hạng vé |
| ticketTypeId | ObjectId | Mã hạng vé |
| zone | String | Khu vực |
| orderCode | String | Mã đơn đăng ký |
| status | String | valid, used, cancelled |
| checkedAt | Date | Thời điểm check-in |
| checkedBy | ObjectId | Người check-in |
| cancelledAt | Date | Thời điểm hủy |

## 4.6. Collection logs

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã nhật ký |
| ticket | ObjectId | Vé được kiểm tra |
| staff | ObjectId | Người kiểm tra |
| event | ObjectId | Sự kiện |
| action | String | Hành động |
| result | String | success hoặc failed |
| message | String | Nội dung kết quả |
| at | Date | Thời điểm thực hiện |

## 4.7. Collection waitlists

| Trường | Kiểu dữ liệu |
|---|---|
| _id | ObjectId |
| event | ObjectId |
| user | ObjectId |
| status | String |
| notifiedAt | Date |

Trạng thái thiết kế:

waiting, notified, booked, cancelled.

Đây là mô hình dữ liệu dành cho hướng phát triển.

## 4.8. Collection notifications

| Trường | Kiểu dữ liệu |
|---|---|
| _id | ObjectId |
| user | ObjectId |
| event | ObjectId |
| title | String |
| message | String |
| type | String |
| read | Boolean |

Đây là mô hình mở rộng cho chức năng thông báo.

## 4.9. Sơ đồ quan hệ dữ liệu

```mermaid
erDiagram
    USERS ||--o{ TICKETS : owns
    EVENTS ||--o{ TICKETS : contains
    EVENTS ||--o{ TICKET_TYPES : embeds
    USERS ||--o{ EVENTS : creates
    TICKETS ||--o{ LOGS : records
    USERS ||--o{ LOGS : checks
    EVENTS ||--o{ LOGS : relates
    USERS ||--o{ WAITLISTS : joins
    EVENTS ||--o{ WAITLISTS : relates
    USERS ||--o{ NOTIFICATIONS : receives
```

## 4.10. Công thức thống kê

Số vé còn lại:

```text
remaining = capacity - sold
```

Tỷ lệ lấp đầy:

```text
occupancy = sold / capacity * 100
```

Doanh thu giả lập:

```text
totalRevenue = tổng giá của các vé chưa bị hủy
```

Giá vé được lưu tại thời điểm đăng ký để tránh thay đổi
doanh thu lịch sử khi Admin cập nhật bảng giá.

---

# PHẦN 05. THIẾT KẾ REST API

## 5.1. Địa chỉ API

Local:

http://localhost:3000/api

Production:

https://eventpass-x.onrender.com/api

Định dạng trao đổi dữ liệu: JSON.

## 5.2. Danh sách REST API

| STT | Method | Endpoint | Chức năng | Quyền |
|---:|---|---|---|---|
| 1 | GET | /health | Kiểm tra máy chủ | Public |
| 2 | POST | /auth/register | Đăng ký | Public |
| 3 | POST | /auth/login | Đăng nhập | Public |
| 4 | GET | /events | Danh sách sự kiện | Public |
| 5 | GET | /events/:id | Chi tiết sự kiện | Public |
| 6 | GET | /events/:id/ticket-types | Xem hạng vé | Public |
| 7 | POST | /events | Tạo sự kiện | Admin |
| 8 | PUT | /events/:id | Cập nhật sự kiện | Admin |
| 9 | PUT | /events/:id/ticket-types | Cập nhật hạng vé | Admin |
| 10 | POST | /events/:id/book | Đăng ký vé | Customer |
| 11 | GET | /tickets | Xem vé cá nhân | Auth |
| 12 | PUT | /tickets/:id/cancel | Hủy vé | Customer |
| 13 | POST | /checkin | Check-in | Admin, Staff |
| 14 | GET | /checkin/history | Lịch sử check-in | Admin |
| 15 | GET | /stats | Thống kê | Admin |
| 16 | GET | /guests | Danh sách khách tham dự | Admin |
| 17 | DELETE | /events/:id | Xóa sự kiện | Admin |

## 5.3. Dữ liệu đầu vào và đầu ra

| API | Input chính | Output chính |
|---|---|---|
| Health | Không | Trạng thái máy chủ |
| Register | name, email, password, phone | Thông tin tài khoản |
| Login | email, password | JWT, role, user |
| Events | Không | Danh sách sự kiện |
| Event Detail | id | Chi tiết sự kiện |
| Ticket Types | id | Danh sách hạng vé |
| Create Event | name, category, venue, date, capacity, price | Sự kiện mới |
| Update Event | id, dữ liệu cập nhật | Sự kiện sau cập nhật |
| Update Ticket Types | id, ticketTypes | Hạng vé đã cập nhật |
| Book Ticket | id, tier, quantity | Vé điện tử |
| My Tickets | JWT | Danh sách vé cá nhân |
| Cancel Ticket | id, JWT | Kết quả hủy vé |
| Check-in | code, JWT | Kết quả kiểm tra vé |
| Check-in History | JWT | Danh sách nhật ký |
| Statistics | JWT | Số liệu thống kê |
| Guests | JWT | Danh sách khách tham dự |
| Delete Event | id, JWT | Kết quả xóa |

## 5.4. Ví dụ API đăng ký

Method: POST

Endpoint: /api/auth/register

```json
{
  "name": "Khach Hang Demo",
  "email": "customer.demo@example.com",
  "password": "DemoPassword123",
  "phone": "0900000000"
}
```

Dữ liệu trên chỉ là ví dụ kiểm thử.

## 5.5. Ví dụ API đăng nhập

Method: POST

Endpoint: /api/auth/login

```json
{
  "email": "customer.demo@example.com",
  "password": "DemoPassword123"
}
```

Phản hồi minh họa:

```json
{
  "success": true,
  "message": "Đăng nhập thành công.",
  "token": "JWT_TOKEN",
  "role": "customer"
}
```

## 5.6. Ví dụ API tạo sự kiện

Method: POST

Endpoint: /api/events

Authorization: Bearer ADMIN_TOKEN

```json
{
  "name": "LUXE REBEL 2027",
  "category": "Âm nhạc",
  "venue": "Nha Trang, Khánh Hòa",
  "date": "2027-03-20T19:00:00+07:00",
  "capacity": 200,
  "price": 1800000,
  "tier": "STANDARD",
  "status": "open",
  "seatingEnabled": false,
  "description": "Sự kiện giả lập phục vụ học tập."
}
```

## 5.7. Ví dụ API đăng ký vé

Method: POST

Endpoint: /api/events/:id/book

Authorization: Bearer CUSTOMER_TOKEN

```json
{
  "tier": "STANDARD",
  "quantity": 1
}
```

Phản hồi minh họa:

```json
{
  "success": true,
  "message": "Đăng ký thành công",
  "eventName": "LUXE REBEL 2027",
  "quantity": 1,
  "tier": "STANDARD",
  "unitPrice": 1800000,
  "total": 1800000,
  "paymentStatus": "simulated"
}
```

## 5.8. Ví dụ API check-in

Method: POST

Endpoint: /api/checkin

Authorization: Bearer STAFF_TOKEN

```json
{
  "code": "MA_VE_CAN_KIEM_TRA"
}
```

Nếu vé hợp lệ, hệ thống cập nhật trạng thái thành used.

Nếu vé đã sử dụng hoặc đã hủy, hệ thống từ chối.

## 5.9. HTTP Status Code

| Mã | Ý nghĩa |
|---|---|
| 200 | Thao tác thành công |
| 201 | Tạo dữ liệu thành công |
| 400 | Dữ liệu không hợp lệ |
| 401 | Chưa xác thực hoặc xác thực thất bại |
| 403 | Không có quyền truy cập |
| 404 | Không tìm thấy dữ liệu |
| 409 | Xung đột dữ liệu |
| 500 | Lỗi máy chủ |

---

# PHẦN 06. THIẾT KẾ KIẾN TRÚC HỆ THỐNG

## 6.1. Kiến trúc tổng thể

```mermaid
flowchart TD
    W[Website HTML CSS JS EJS]
    M[Mobile React Native Expo]
    P[Postman]
    W --> API[REST API HTTPS]
    M --> API
    P --> API
    API --> R[Express Routes]
    R --> A[Authentication Middleware]
    A --> C[Controllers]
    C --> MD[Mongoose Models]
    MD --> DB[(MongoDB Atlas)]
```

## 6.2. Mô hình MVC

### Model

Thư mục backend/models.

Chịu trách nhiệm:

- Khai báo schema.
- Kiểm tra cấu trúc dữ liệu.
- Thiết lập quan hệ.
- Tương tác MongoDB.

### View

Thư mục backend/views và backend/public.

Chịu trách nhiệm:

- Hiển thị giao diện.
- Tiếp nhận thao tác.
- Hiển thị dữ liệu từ API.
- Thông báo kết quả.

### Controller

Thư mục backend/controllers.

Chịu trách nhiệm:

- Xử lý nghiệp vụ.
- Kiểm tra dữ liệu.
- Thực hiện thao tác CRUD.
- Kiểm tra sức chứa.
- Xử lý đăng ký và hủy vé.
- Kiểm tra mã vé.
- Tổng hợp thống kê.

### Routes

Thư mục backend/routes.

Chịu trách nhiệm:

- Khai báo endpoint.
- Phân loại HTTP Method.
- Kết nối Middleware và Controller.

### Middleware

Thư mục backend/middleware.

Chịu trách nhiệm:

- Xác thực JWT.
- Kiểm tra vai trò.
- Ngăn truy cập trái quyền.

## 6.3. Luồng xử lý đăng nhập

```mermaid
sequenceDiagram
    participant U as Người dùng
    participant A as REST API
    participant D as MongoDB
    U->>A: POST auth/login
    A->>D: Tìm tài khoản theo email
    D-->>A: Thông tin tài khoản
    A->>A: Kiểm tra mật khẩu bcrypt
    A->>A: Tạo JWT
    A-->>U: Token và vai trò
```

## 6.4. Luồng xử lý đăng ký vé

```mermaid
sequenceDiagram
    participant M as Mobile
    participant A as REST API
    participant D as MongoDB
    M->>A: POST events/id/book
    A->>A: Xác thực Customer
    A->>D: Kiểm tra và cập nhật sức chứa
    D-->>A: Kết quả cập nhật
    A->>D: Tạo vé điện tử
    D-->>A: Thông tin vé
    A-->>M: Đăng ký thành công
    M->>A: GET tickets
    A-->>M: Danh sách vé mới
```

Hệ thống sử dụng cập nhật có điều kiện để kiểm soát
sức chứa và giảm nguy cơ đăng ký vượt số vé.

Quy trình tạo vé và cập nhật sức chứa chưa sử dụng
MongoDB transaction xuyên suốt. Cần kiểm thử thêm
các tình huống lỗi và truy cập đồng thời.

## 6.5. Luồng xử lý check-in

```mermaid
sequenceDiagram
    participant S as Admin hoặc Staff
    participant A as REST API
    participant D as MongoDB
    S->>A: POST checkin với mã vé
    A->>A: Kiểm tra quyền
    A->>D: Tìm vé theo mã
    D-->>A: Trạng thái vé
    alt Vé hợp lệ
        A->>D: Cập nhật trạng thái used
        A->>D: Ghi nhật ký
        A-->>S: Check-in thành công
    else Vé không hợp lệ
        A-->>S: Từ chối check-in
    end
```

## 6.6. Đồng bộ dữ liệu

Website và Mobile không sử dụng hai cơ sở dữ liệu riêng.

Khi Admin tạo sự kiện, thông tin được lưu vào MongoDB.

Khi Mobile gọi GET /events, ứng dụng nhận danh sách
sự kiện mới nhất từ Backend.

Khi khách hàng đăng ký vé, Backend tạo dữ liệu tickets.

Khi Website gọi GET /guests, quản trị viên nhận được
thông tin vé vừa được đăng ký.

Đây là cơ chế đồng bộ thông qua REST API và thao tác
tải lại dữ liệu, không phải đồng bộ WebSocket thời gian thực.

---

# PHẦN 07. THIẾT KẾ BẢO MẬT VÀ KIỂM THỬ

## 7.1. Xác thực

Hệ thống sử dụng JSON Web Token.

Sau khi đăng nhập thành công, Backend trả về Token.

Các API yêu cầu xác thực sử dụng Header:

```text
Authorization: Bearer JWT_TOKEN
```

Middleware kiểm tra Token trước khi thực hiện nghiệp vụ.

## 7.2. Phân quyền

- Admin được phép truy cập chức năng quản trị.
- Staff được phép kiểm tra vé.
- Customer được phép đăng ký và quản lý vé cá nhân.
- Người chưa đăng nhập không được truy cập API bảo vệ.

## 7.3. Bảo vệ dữ liệu

- Mật khẩu được băm bằng bcryptjs.
- Thông tin kết nối được lưu trong biến môi trường.
- Không đưa file .env lên GitHub.
- Không công khai JWT Secret.
- Không công khai mật khẩu MongoDB.
- Sử dụng HTTPS khi triển khai trực tuyến.
- Kiểm tra dữ liệu đầu vào.
- Kiểm tra quyền sở hữu khi hủy vé.
- Kiểm tra trạng thái vé khi check-in.

## 7.4. Kế hoạch kiểm thử REST API

| Mã | Nội dung | Kết quả mong đợi |
|---|---|---|
| TC01 | Kiểm tra Health | Máy chủ hoạt động |
| TC02 | Đăng ký | Tạo tài khoản |
| TC03 | Đăng nhập | Nhận JWT |
| TC04 | Xem sự kiện | Nhận danh sách |
| TC05 | Xem chi tiết | Nhận dữ liệu sự kiện |
| TC06 | Xem hạng vé | Nhận danh sách hạng |
| TC07 | Tạo sự kiện | Tạo thành công |
| TC08 | Sửa sự kiện | Cập nhật thành công |
| TC09 | Sửa hạng vé | Cập nhật giá và sức chứa |
| TC10 | Đăng ký vé | Tạo vé điện tử |
| TC11 | Xem vé cá nhân | Nhận danh sách vé |
| TC12 | Hủy vé | Trạng thái cancelled |
| TC13 | Check-in | Trạng thái used |
| TC14 | Lịch sử check-in | Nhận nhật ký |
| TC15 | Thống kê | Nhận số liệu |
| TC16 | Khách tham dự | Nhận danh sách |
| TC17 | Xóa sự kiện | Xóa sự kiện không có vé liên kết |

Đã thực hiện kiểm thử 17 API bằng Postman
trong quá trình phát triển.

Collection được lưu tại:

[EventPassX.postman_collection.json](postman/EventPassX.postman_collection.json)

## 7.5. Kiểm thử xác thực

Mã kiểm thử: TC18.

Method: GET.

Endpoint:

https://eventpass-x.onrender.com/api/stats

Điều kiện: Không cung cấp JWT Token.

Kết quả thực tế:

```json
{
  "error": "Bạn cần đăng nhập"
}
```

HTTP Status: 401 Unauthorized.

Đánh giá: Đạt.

![Kiểm thử 401](screenshots/36-api-unauthorized.png)

## 7.6. Kiểm thử phân quyền

Mã kiểm thử: TC19.

Method: GET.

Endpoint:

https://eventpass-x.onrender.com/api/stats

Điều kiện: Sử dụng JWT của tài khoản Customer.

Kết quả thực tế:

```json
{
  "error": "Bạn không có quyền truy cập"
}
```

HTTP Status: 403 Forbidden.

Đánh giá: Đạt.

![Kiểm thử 403](screenshots/37-api-forbidden.png)

## 7.7. Kiểm thử nghiệp vụ bổ sung

| Nội dung | Kết quả mong đợi |
|---|---|
| Đăng nhập sai mật khẩu | Từ chối đăng nhập |
| Đăng ký vượt sức chứa | Không tạo vé |
| Đăng ký sự kiện đã đóng | Từ chối |
| Hủy vé của người khác | Từ chối |
| Sử dụng lại vé đã check-in | Từ chối |
| Check-in vé đã hủy | Từ chối |
| Xóa sự kiện đã có vé | Từ chối |

Các trường hợp trên là tiêu chí kiểm thử bổ sung.
Không khẳng định đã kiểm thử thành công toàn bộ
nếu chưa có kết quả thực tế tương ứng.

## 7.8. Kiểm thử Website sang Mobile

Mã kiểm thử: TC20.

Ngày thực hiện: 25/12/2026.

### Dữ liệu kiểm thử

| Trường | Giá trị |
|---|---|
| Tên sự kiện | LUXE REBEL 2027 |
| Danh mục | Âm nhạc |
| Địa điểm | Nha Trang, Khánh Hòa |
| Ngày tổ chức | 20/03/2027 |
| Sức chứa | 200 |
| Giá vé | 1.800.000 VNĐ |
| Hạng vé | STANDARD |

### Các bước thực hiện

1. Đăng nhập Website bằng tài khoản Admin.
2. Mở chức năng tạo sự kiện.
3. Nhập thông tin LUXE REBEL 2027.
4. Lưu sự kiện.
5. Mở ứng dụng Mobile.
6. Tải lại danh sách sự kiện.
7. Kiểm tra sự kiện vừa tạo.

### Kết quả thực tế

- Sự kiện LUXE REBEL 2027 xuất hiện trên Mobile.
- Địa điểm hiển thị đúng.
- Giá vé hiển thị 1.800.000 VNĐ.
- Số vé còn lại hiển thị 200.

Đánh giá: Đạt.

![Website sang Mobile](screenshots/38-sync-web-to-mobile.png)

## 7.9. Kiểm thử Mobile sang Website

Mã kiểm thử: TC21.

Ngày thực hiện: 25/12/2026.

Môi trường: Expo Snack Android.

### Các bước thực hiện

1. Đăng nhập bằng tài khoản Customer.
2. Chọn sự kiện LUXE REBEL 2027.
3. Nhấn đăng ký nhận vé.
4. Xác nhận đăng ký.
5. Kiểm tra ví điện tử.
6. Mở Website quản trị.
7. Tải lại dữ liệu.
8. Mở danh sách khách tham dự.

### Kết quả thực tế

- Mobile thông báo đăng ký thành công.
- Vé được lưu vào ví điện tử.
- Tên sự kiện: LUXE REBEL 2027.
- Hạng vé: STANDARD.
- Trạng thái Mobile: Vé hợp lệ.
- Website xuất hiện bản ghi vé mới.
- Trạng thái Website: Còn hiệu lực.

Đánh giá: Đạt.

![Mobile sang Website](screenshots/39-sync-mobile-to-web.png)

## 7.10. Hạn chế phát hiện trong quá trình kiểm thử

Khi chạy Mobile trên Expo Web, thao tác nhấn nút
đăng ký nhận vé không phát sinh request book.

Các API login, events và tickets vẫn trả về 200 OK.

Nguyên nhân có thể liên quan đến hộp thoại xác nhận
React Native trên môi trường Web.

Sau khi chuyển sang Expo Snack Android,
thao tác đăng ký vé được thực hiện thành công.

Do đó, Expo Web được sử dụng để xem giao diện,
còn luồng nghiệp vụ Android được kiểm thử bằng
môi trường Expo Snack Android.

## 7.11. Tổng hợp kết quả

| Hạng mục | Kết quả |
|---|---|
| REST API | Đã kiểm thử |
| Xác thực 401 | Đạt |
| Phân quyền 403 | Đạt |
| Đồng bộ Website sang Mobile | Đạt |
| Đồng bộ Mobile sang Website | Đạt |
| Kết nối MongoDB Atlas | Đạt |
| Triển khai Render | Đạt |
| Tạo APK | Đạt |
| Camera trên môi trường mô phỏng | Đã mở giao diện |
| Quét QR bằng thiết bị thật | Chưa xác nhận |
| Cài APK trên Android thật | Chưa xác nhận |

---

# PHẦN 08. TRIỂN KHAI VÀ ĐÓNG GÓI ỨNG DỤNG

## 8.1. MongoDB Atlas

Cơ sở dữ liệu: EventPassX.

Sử dụng MongoDB Atlas để lưu trữ dữ liệu trực tuyến.

Dữ liệu từ MongoDB Local được chuyển lên Atlas
bằng công cụ mongodump và mongorestore.

Backend được cấu hình kết nối thông qua MONGO_URI.

![MongoDB Local](screenshots/18-mongodb-local.png)

![MongoDB Atlas](screenshots/19-mongodb-atlas.png)

![Atlas Health](screenshots/20-api-atlas-health.png)

## 8.2. Triển khai Backend trên Render

| Cấu hình | Giá trị |
|---|---|
| Service | eventpass-x |
| Runtime | Node |
| Branch | main |
| Root Directory | backend |
| Build Command | npm ci |
| Start Command | npm start |
| Hosting | Render |
| Database | MongoDB Atlas |

Biến môi trường:

- MONGO_URI.
- JWT_SECRET.
- ADMIN_PASSWORD.

Không công khai giá trị thật trong tài liệu.

Website:

https://eventpass-x.onrender.com

API:

https://eventpass-x.onrender.com/api

Health:

https://eventpass-x.onrender.com/api/health

![Render Deploy](screenshots/21-render-deploy-success.png)

![Render Health](screenshots/22-api-render-health.png)

![Website Dashboard](screenshots/23-website-render-dashboard.png)

## 8.3. Cấu hình Mobile

File mobile/config.js:

```javascript
export const API =
  'https://eventpass-x.onrender.com/api';
```

Ứng dụng sử dụng Backend trực tuyến thay vì
địa chỉ localhost của máy tính.

## 8.4. Build Android

Công cụ: Expo EAS Build.

Tên ứng dụng: EVENTPASS X.

Android Package:

```text
vn.eventpassx.luxerebel
```

Build Profile: preview.

Định dạng: APK.

Lệnh build:

```bash
npx eas-cli build --platform android --profile preview
```

Kết quả: Build thành công.

[Liên kết EAS Build](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x/builds/9f65909b-0267-49c2-9d00-9a35015903ae)

![EAS Build](screenshots/24-eas-build-success.png)

## 8.5. Liên kết tải APK

[Tải EventPassX.apk](https://drive.google.com/file/d/1slFQF_zuxJ6Mto5JjaGV0HEMz1BpUfIl/view)

APK được lưu trên Google Drive để thuận tiện tải xuống.

Việc build thành công không thay thế cho kiểm thử
cài đặt trên thiết bị Android thật.

## 8.6. Quản lý mã nguồn GitHub

Repository:

https://github.com/dianh2456/FinalExam

Cấu trúc nộp bài:

```text
FinalExam/
├── backend/
├── mobile/
├── postman/
├── screenshots/
├── .gitignore
├── README.md
└── DOC.md
```

Không đưa node_modules, file .env,
Token thật và thông tin xác thực lên GitHub.

---

# PHẦN 09. KẾ HOẠCH THỰC HIỆN VÀ ĐÁNH GIÁ

## 9.1. Các giai đoạn thực hiện

| Giai đoạn | Nội dung | Kết quả |
|---|---|---|
| 1 | Phân tích đề tài | Xác định nghiệp vụ |
| 2 | Thiết kế chức năng | Xác định vai trò và giao diện |
| 3 | Thiết kế dữ liệu | Xây dựng schema MongoDB |
| 4 | Xây dựng Backend | Express và MVC |
| 5 | Xây dựng REST API | 17 endpoint |
| 6 | Kiểm thử Postman | Kiểm tra API |
| 7 | Xây dựng Website | Giao diện quản trị và khách hàng |
| 8 | Xây dựng Mobile | React Native Expo |
| 9 | Tích hợp QR | Vé điện tử và camera |
| 10 | Triển khai MongoDB | MongoDB Atlas |
| 11 | Triển khai Backend | Render HTTPS |
| 12 | Build Android | APK bằng EAS |
| 13 | Kiểm thử bảo mật | 401 và 403 |
| 14 | Kiểm thử tích hợp | Đồng bộ hai chiều |
| 15 | Hoàn thiện tài liệu | README và DOC |
| 16 | Quay video demo | Bổ sung sau |

## 9.2. Đối chiếu chuẩn đầu ra NodeJS

| Yêu cầu | Kết quả thực hiện |
|---|---|
| MVC | Có Models, Views, Controllers, Routes |
| Tối thiểu 3 collection nghiệp vụ | events, tickets, logs |
| CRUD | Quản lý sự kiện |
| Tìm kiếm và lọc | Giao diện danh sách sự kiện |
| Tối thiểu 15 API | 17 REST API |
| Xác thực | JWT |
| Phân quyền | Admin, Staff, Customer |
| Tối thiểu 5 trang chức năng | Các màn hình Website quản trị |
| Responsive | Giao diện thích nghi màn hình |
| Postman | Có collection import được |
| HTTPS | Render |

## 9.3. Đối chiếu chuẩn đầu ra React Native

| Yêu cầu | Kết quả thực hiện |
|---|---|
| Tối thiểu 5 màn hình | Có nhiều màn hình chức năng |
| Điều hướng | Điều hướng theo trạng thái màn hình |
| Component | Có |
| Props | Có |
| State | Có |
| Hooks | useState, useEffect, useRef |
| Kết nối API | Fetch API |
| Đăng nhập | JWT qua HTTPS |
| Thao tác nghiệp vụ | Đăng ký, xem và hủy vé |
| CRUD đầy đủ một phân hệ | Cần đối chiếu thêm yêu cầu cập nhật dữ liệu trên Mobile |
| Trạng thái tải | ActivityIndicator |
| Trạng thái rỗng và lỗi | Có xử lý thông báo; cần rà soát đầy đủ từng màn hình |
| Tính năng thiết bị | Camera QR |
| APK | Đã build thành công |
| Đồng bộ dữ liệu | Đã kiểm thử hai chiều |

## 9.4. Kết quả đạt được

- Xây dựng Backend NodeJS.
- Xây dựng Website quản trị.
- Xây dựng ứng dụng React Native.
- Xây dựng 17 REST API.
- Quản lý dữ liệu bằng MongoDB.
- Triển khai MongoDB Atlas.
- Triển khai Render bằng HTTPS.
- Xác thực JWT và phân quyền.
- Quản lý sự kiện và hạng vé.
- Đăng ký và hủy vé điện tử.
- Kiểm tra vé và lưu nhật ký.
- Thống kê doanh thu giả lập.
- Build APK Android.
- Kiểm thử xác thực và phân quyền.
- Kiểm thử đồng bộ dữ liệu hai chiều.

## 9.5. Hạn chế

- Chưa tích hợp thanh toán thật.
- Chưa hoàn thiện chức năng danh sách chờ.
- Chưa hoàn thiện thông báo đẩy.
- Chưa xác nhận cài đặt APK trên Android thật.
- Chưa xác nhận quét QR bằng camera thiết bị thật.
- Hộp thoại xác nhận còn hạn chế trên Expo Web.
- Cần kiểm thử thêm truy cập đồng thời.
- Cần rà soát tính nhất quán dữ liệu khi xảy ra lỗi.
- Cần rà soát các cảnh báo bảo mật thư viện.
- Cần đối chiếu đầy đủ yêu cầu CRUD trên Mobile.

## 9.6. Hướng phát triển

- Bổ sung thông báo sự kiện.
- Hoàn thiện danh sách chờ.
- Bổ sung kiểm thử tự động.
- Tăng cường bảo mật.
- Cải thiện khả năng phục hồi khi xảy ra lỗi.
- Hoàn thiện kiểm thử trên thiết bị thật.
- Tối ưu hiệu năng và trải nghiệm người dùng.

---

# PHỤ LỤC A. HÌNH ẢNH MINH CHỨNG

## A.1. Kiểm thử 17 REST API

### 01. API Health

![Health](screenshots/01-api-health.png)

### 02. Đăng ký

![Register](screenshots/02-api-register.png)

### 03. Đăng nhập

![Login](screenshots/03-api-login.png)

### 04. Danh sách sự kiện

![Events](screenshots/04-api-events.png)

### 05. Chi tiết sự kiện

![Detail](screenshots/05-api-event-detail.png)

### 06. Hạng vé

![Ticket Types](screenshots/06-api-ticket-types.png)

### 07. Tạo sự kiện

![Create](screenshots/07-api-create-event.png)

### 08. Cập nhật sự kiện

![Update](screenshots/08-api-update-event.png)

### 09. Cập nhật hạng vé

![Update Types](screenshots/09-api-update-ticket-types.png)

### 10. Đăng ký vé

![Booking](screenshots/10-api-book-ticket.png)

### 11. Danh sách vé

![Tickets](screenshots/11-api-my-tickets.png)

### 12. Hủy vé

![Cancel](screenshots/12-api-cancel-ticket.png)

### 13. Check-in

![Checkin](screenshots/13-api-checkin.png)

### 14. Lịch sử check-in

![History](screenshots/14-api-checkin-history.png)

### 15. Thống kê

![Stats](screenshots/15-api-stats.png)

### 16. Khách tham dự

![Guests](screenshots/16-api-guests.png)

### 17. Xóa sự kiện

![Delete](screenshots/17-api-delete-event.png)

## A.2. Cơ sở dữ liệu và triển khai

### 18. MongoDB Local

![MongoDB Local](screenshots/18-mongodb-local.png)

### 19. MongoDB Atlas

![Atlas](screenshots/19-mongodb-atlas.png)

### 20. Kiểm tra kết nối Atlas

![Atlas Health](screenshots/20-api-atlas-health.png)

### 21. Render Deploy

![Deploy](screenshots/21-render-deploy-success.png)

### 22. Render Health

![Render Health](screenshots/22-api-render-health.png)

### 23. Website Dashboard

![Dashboard](screenshots/23-website-render-dashboard.png)

### 24. EAS Build

![Build](screenshots/24-eas-build-success.png)

## A.3. Ứng dụng Mobile

### 25. Đăng nhập

![Mobile Login](screenshots/25-mobile-login.png)

### 26. Trang chủ

![Home](screenshots/26-mobile-home.png)

### 27. Chi tiết sự kiện

![Event Detail](screenshots/27-mobile-event-detail.png)

### 28. Đăng ký vé

![Book Ticket](screenshots/28-mobile-book-ticket.png)

### 29. Đăng ký thành công

![Success](screenshots/29-mobile-booking-success.png)

### 30. Danh sách vé và lịch sự kiện

![Tickets](screenshots/30-mobile-my-tickets.png)

### 31. Vé điện tử QR

![QR](screenshots/31-mobile-ticket-qr.png)

### 32. Thông tin cá nhân

![Profile](screenshots/32-mobile-profile.png)

### 33. Giao diện camera

![Scanner](screenshots/33-mobile-staff-scan.png)

### 34. Kết quả check-in

![Checkin](screenshots/34-mobile-checkin-success.png)

## A.4. Kiểm thử và đồng bộ

### 35. Postman Collection

![Postman](screenshots/35-postman-collection.png)

### 36. Xác thực 401

![Unauthorized](screenshots/36-api-unauthorized.png)

### 37. Phân quyền 403

![Forbidden](screenshots/37-api-forbidden.png)

### 38. Website sang Mobile

![Web Mobile](screenshots/38-sync-web-to-mobile.png)

### 39. Mobile sang Website

![Mobile Web](screenshots/39-sync-mobile-to-web.png)

---

# PHỤ LỤC B. LIÊN KẾT NỘP BÀI

| Nội dung | Liên kết |
|---|---|
| GitHub | [FinalExam](https://github.com/dianh2456/FinalExam) |
| Website | [EVENTPASS X](https://eventpass-x.onrender.com) |
| REST API | [API](https://eventpass-x.onrender.com/api) |
| API Health | [Health](https://eventpass-x.onrender.com/api/health) |
| Expo | [Expo Project](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x) |
| EAS Build | [Build Android](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x/builds/9f65909b-0267-49c2-9d00-9a35015903ae) |
| APK | [EventPassX.apk](https://drive.google.com/file/d/1slFQF_zuxJ6Mto5JjaGV0HEMz1BpUfIl/view) |
| Postman | [Collection](postman/EventPassX.postman_collection.json) |
| README | [README.md](README.md) |
| Video demo | Bổ sung sau |

## Tài khoản demo

| Vai trò | Email |
|---|---|
| Admin | admin@eventpass.local |
| Staff | staff@eventpass.local |
| Customer | Đăng ký tài khoản mới |

Mật khẩu demo được cung cấp riêng cho giảng viên.

---

# PHỤ LỤC C. TÀI LIỆU THAM KHẢO

- NodeJS: https://nodejs.org/
- ExpressJS: https://expressjs.com/
- MongoDB: https://www.mongodb.com/docs/
- Mongoose: https://mongoosejs.com/docs/
- React Native: https://reactnative.dev/
- Expo: https://docs.expo.dev/
- Expo EAS: https://docs.expo.dev/build/introduction/
- Render: https://render.com/docs
- Postman: https://learning.postman.com/
- GitHub: https://docs.github.com/

Tài liệu hướng dẫn mẫu dự án cuối môn Pet Adoption
được sử dụng để tham khảo cấu trúc phân tích,
thiết kế nghiệp vụ và đánh giá sản phẩm.

---

# KẾT LUẬN

EVENTPASS X – LUXE REBEL là dự án quản lý sự kiện
và vé điện tử được xây dựng trên nền tảng Website
và React Native Android.

Hệ thống sử dụng NodeJS, Express, MongoDB,
REST API và xác thực JWT để xử lý nghiệp vụ tập trung.

Website hỗ trợ quản trị sự kiện, hạng vé,
khách tham dự và thống kê.

Mobile hỗ trợ khám phá sự kiện, đăng ký vé,
ví điện tử, lịch sự kiện và giao diện camera QR.

Quá trình kiểm thử đã chứng minh dữ liệu được đồng bộ
hai chiều giữa Website và Mobile thông qua REST API
và MongoDB Atlas.

Hệ thống đã được triển khai trực tuyến bằng Render
và build APK bằng Expo EAS.

Dự án giúp sinh viên vận dụng kiến thức lập trình
Backend, thiết kế cơ sở dữ liệu, xây dựng REST API,
phát triển ứng dụng đa nền tảng và triển khai phần mềm.

Các hạn chế còn lại được ghi nhận để tiếp tục
hoàn thiện và phục vụ quá trình bảo vệ dự án.

---

**Sinh viên thực hiện: Nguyễn Lê Duy Anh**

**EVENTPASS X — LUXE REBEL**

**LIVE DIFFERENTLY.**

**© 2026 – Dự án kết thúc môn NodeJS và React Native.**
