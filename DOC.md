
# DỰ ÁN KẾT THÚC MÔN NODEJS VÀ REACT NATIVE

# EVENTPASS X — LUXE REBEL

## HỆ THỐNG QUẢN LÝ SỰ KIỆN VÀ VÉ ĐIỆN TỬ

> BREAK THE RULES. BE YOUR OWN ICON.
>
> NO LABEL. NO LIMIT. NO RULES.

---

## THÔNG TIN DỰ ÁN

| Thông tin | Nội dung |
|---|---|
| Sinh viên thực hiện | Nguyễn Lê Duy Anh |
| Lớp | CD-CNTT18A |
| Mã sinh viên | CD-CNTT18A03 |
| Chủ đề | 33 - Event Ticket |
| Tên hệ thống | EVENTPASS X |
| Phiên bản | LUXE REBEL 1.0.0 |
| Học phần | Lập trình NodeJS và Lập trình di động |
| Nền tảng | Website và Android |
| Backend | NodeJS - ExpressJS |
| Database | MongoDB Atlas |
| Mobile | React Native - Expo |
| Hosting | Render |
| Năm thực hiện | 2026 |

Một sinh viên - Một hệ thống - Hai nền tảng.

Website và Android sử dụng chung máy chủ REST API, chung cơ sở dữ liệu MongoDB và chung hệ thống tài khoản.

Hai học phần được đánh giá độc lập.

---

# PHẦN 01. PHÂN TÍCH BÀI TOÁN THỰC TẾ

## 1.1. Đặt vấn đề

Trong lĩnh vực tổ chức sự kiện âm nhạc, thời trang và nghệ thuật, việc quản lý thông tin sự kiện, khách tham dự và vé vào cửa là một công việc quan trọng.

Nếu sử dụng phương pháp quản lý thủ công bằng giấy tờ, bảng tính hoặc tin nhắn, đơn vị tổ chức có thể gặp các vấn đề:

- Khó quản lý nhiều sự kiện cùng lúc.
- Trùng lặp thông tin khách tham dự.
- Khó kiểm soát số lượng vé đã đăng ký.
- Phát hành vé vượt quá sức chứa.
- Vé có thể bị sử dụng nhiều lần.
- Khó thống kê doanh thu.
- Khó theo dõi lịch sử khách tham dự.
- Khách hàng mất thời gian đăng ký và nhận vé.
- Dữ liệu giữa các bộ phận không được đồng bộ.

EVENTPASS X được xây dựng nhằm giải quyết những vấn đề trên bằng hệ thống quản lý sự kiện và vé điện tử tập trung.

## 1.2. Giải pháp đề xuất

Xây dựng hệ thống gồm hai nền tảng:

### Website quản lý

Hỗ trợ quản trị viên quản lý sự kiện, hạng vé, khách tham dự, xác thực vé và theo dõi số liệu thống kê.

### Ứng dụng Android

Hỗ trợ khách hàng khám phá sự kiện, đăng ký nhận vé, quản lý vé điện tử, xem lịch sự kiện và xuất trình mã QR.

Nhân viên và quản trị viên có thể sử dụng chức năng kiểm tra vé trên ứng dụng.

## 1.3. Mục tiêu dự án

- Xây dựng Backend theo mô hình MVC.
- Xây dựng REST API sử dụng JSON.
- Quản lý dữ liệu bằng MongoDB.
- Xây dựng hệ thống xác thực và phân quyền.
- Quản lý thông tin sự kiện.
- Quản lý sức chứa và các hạng vé.
- Đăng ký nhận vé điện tử.
- Sinh mã QR cho từng vé.
- Kiểm tra trạng thái vé.
- Ngăn sử dụng lại vé đã check-in.
- Thống kê số lượng vé và doanh thu giả lập.
- Đồng bộ dữ liệu Website và Android.
- Triển khai hệ thống trên Internet bằng HTTPS.
- Build ứng dụng Android dưới dạng APK.

## 1.4. Phạm vi và giới hạn

Dự án phục vụ mục đích học tập.

- Sử dụng dữ liệu sự kiện mô phỏng.
- Không thực hiện thanh toán thật.
- Không tích hợp ngân hàng hoặc ví điện tử.
- Không yêu cầu thiết bị quét mã chuyên dụng.
- Sử dụng camera của thiết bị di động để hỗ trợ quét QR.
- Không đại diện cho nghệ sĩ hoặc đơn vị tổ chức sự kiện thật.
- Các mức giá chỉ phục vụ mô phỏng nghiệp vụ.

## 1.5. Đối tượng sử dụng

| Đối tượng | Nhu cầu |
|---|---|
| Quản trị viên | Quản lý toàn bộ hệ thống sự kiện |
| Nhân viên | Kiểm tra vé và xác nhận khách tham dự |
| Khách hàng | Khám phá sự kiện và đăng ký nhận vé |

## 1.6. Lợi ích của hệ thống

- Giảm thao tác quản lý thủ công.
- Hạn chế sai sót dữ liệu.
- Kiểm soát số lượng vé.
- Hỗ trợ xác thực vé nhanh chóng.
- Tập trung dữ liệu trên một hệ thống.
- Hỗ trợ truy cập từ nhiều thiết bị.
- Nâng cao trải nghiệm khách hàng.

## 1.7. Chuẩn đầu ra của dự án

| NodeJS và Website | React Native và Android |
|---|---|
| Mô hình MVC | Tối thiểu 5 màn hình chức năng |
| Tối thiểu 3 collection nghiệp vụ | Component, Props, State, Hooks |
| CRUD, tìm kiếm và lọc | Điều hướng màn hình |
| Tối thiểu 15 REST API | Tích hợp REST API |
| Xác thực và phân quyền | Đăng nhập và phân quyền |
| Tối thiểu 5 trang chức năng | Thao tác nghiệp vụ vé |
| Kiểm thử Postman | Xử lý trạng thái giao diện |
| Triển khai HTTPS | Tính năng camera |
| README.md và DOC.md | Build APK và kiểm thử |

---

# PHẦN 02. VAI TRÒ VÀ PHÂN QUYỀN

## 2.1. ADMIN - Quản trị viên

Quản trị viên chịu trách nhiệm quản lý hệ thống.

Các chức năng:

- Đăng nhập hệ thống.
- Xem Dashboard.
- Xem danh sách sự kiện.
- Tìm kiếm và lọc sự kiện.
- Thêm sự kiện.
- Cập nhật sự kiện.
- Xóa sự kiện khi không có dữ liệu vé liên kết.
- Quản lý sức chứa.
- Cập nhật giá và số lượng từng hạng vé.
- Xem danh sách khách tham dự.
- Kiểm tra mã vé.
- Xem lịch sử check-in.
- Thống kê doanh thu giả lập.

## 2.2. STAFF - Nhân viên

Nhân viên chịu trách nhiệm kiểm tra vé tại sự kiện.

Các chức năng:

- Đăng nhập hệ thống.
- Xem thông tin sự kiện.
- Mở giao diện X-SCAN.
- Sử dụng camera để quét mã QR.
- Nhập mã vé thủ công.
- Xác thực vé.
- Kiểm tra trạng thái vé.

Nhân viên không được phép thực hiện các API quản trị sự kiện dành riêng cho ADMIN.

## 2.3. CUSTOMER - Khách hàng

Khách hàng sử dụng Website hoặc ứng dụng di động để tham gia sự kiện.

Các chức năng:

- Đăng ký tài khoản.
- Đăng nhập.
- Khám phá sự kiện.
- Tìm kiếm theo tên.
- Lọc theo danh mục.
- Xem chi tiết sự kiện.
- Đăng ký nhận vé.
- Xem ví vé điện tử.
- Hiển thị mã QR.
- Hủy vé theo điều kiện.
- Xem lịch sự kiện.
- Xem thông tin cá nhân.
- Đăng xuất.

## 2.4. Bảng phân quyền

| Chức năng | ADMIN | STAFF | CUSTOMER |
|---|:---:|:---:|:---:|
| Đăng nhập | Có | Có | Có |
| Xem sự kiện | Có | Có | Có |
| Tìm kiếm sự kiện | Có | Có | Có |
| Thêm sự kiện | Có | Không | Không |
| Sửa sự kiện | Có | Không | Không |
| Xóa sự kiện | Có | Không | Không |
| Quản lý hạng vé | Có | Không | Không |
| Đăng ký nhận vé | Không | Không | Có |
| Xem vé của mình | Có | Có | Có |
| Hủy vé cá nhân | Không | Không | Có |
| Xác thực QR | Có | Có | Không |
| Xem lịch sử check-in | Có | Không | Không |
| Xem khách tham dự | Có | Không | Không |
| Thống kê doanh thu | Có | Không | Không |

Quyền truy cập được kiểm tra tại Backend, không chỉ dựa vào việc ẩn hoặc hiện nút trên giao diện.

## 2.5. Sơ đồ Use Case

```mermaid
flowchart LR
    A[ADMIN]
    S[STAFF]
    C[CUSTOMER]

    A --> D[Dashboard]
    A --> E[Quản lý sự kiện]
    A --> T[Quản lý hạng vé]
    A --> G[Danh sách khách]
    A --> H[Lịch sử check-in]
    A --> Q[Xác thực vé QR]

    S --> Q

    C --> L[Khám phá sự kiện]
    C --> B[Đăng ký nhận vé]
    C --> W[Ví vé điện tử]
    C --> R[Hủy vé]
    C --> P[Thông tin cá nhân]
```

---

# PHẦN 03. LUỒNG NGHIỆP VỤ VÀ XỬ LÝ DỮ LIỆU

## 3.1. Luồng nghiệp vụ tổng quát

```mermaid
flowchart TD
    A[Admin tạo sự kiện trên Website]
    B[Lưu sự kiện vào MongoDB]
    C[Khách hàng xem sự kiện trên Mobile]
    D[Khách hàng đăng ký nhận vé]
    E[Backend kiểm tra sức chứa]
    F[Tạo vé điện tử và mã QR]
    G[Khách hàng xuất trình vé]
    H[Admin hoặc Staff kiểm tra vé]
    I[Đổi trạng thái vé thành used]
    J[Cập nhật lịch sử và Dashboard]

    A --> B --> C --> D --> E
    E --> F --> G --> H --> I --> J
```

## 3.2. Luồng đăng ký tài khoản

Nguồn dữ liệu:

- Họ tên.
- Email.
- Số điện thoại.
- Mật khẩu.

Quy trình:

1. Khách hàng nhập thông tin đăng ký.
2. Giao diện gửi dữ liệu đến REST API.
3. Backend kiểm tra dữ liệu.
4. Kiểm tra email đã tồn tại.
5. Băm mật khẩu bằng bcryptjs.
6. Tạo tài khoản với vai trò customer.
7. Lưu dữ liệu vào collection users.
8. Trả kết quả đăng ký.

## 3.3. Luồng đăng nhập

```mermaid
sequenceDiagram
    participant U as Người dùng
    participant UI as Website hoặc Mobile
    participant API as Express API
    participant DB as MongoDB

    U->>UI: Nhập email và mật khẩu
    UI->>API: POST /api/auth/login
    API->>DB: Tìm tài khoản
    DB-->>API: Thông tin tài khoản
    API->>API: Kiểm tra mật khẩu
    API->>API: Tạo JWT
    API-->>UI: Token và vai trò
    UI-->>U: Hiển thị giao diện phù hợp
```

JWT được sử dụng để xác thực các yêu cầu tiếp theo.

## 3.4. Luồng quản lý sự kiện

1. Admin đăng nhập Website.
2. Mở chức năng quản lý sự kiện.
3. Nhập thông tin sự kiện.
4. Nhập sức chứa và giá vé.
5. Backend kiểm tra dữ liệu.
6. Lưu sự kiện vào MongoDB.
7. Website tải lại danh sách.
8. Mobile tải dữ liệu từ cùng API.

## 3.5. Luồng đăng ký nhận vé

1. Khách hàng mở danh sách sự kiện.
2. Chọn sự kiện muốn tham gia.
3. Xem thông tin và giá vé.
4. Nhấn đăng ký nhận vé.
5. Xác nhận đăng ký.
6. Backend kiểm tra tài khoản.
7. Kiểm tra trạng thái và thời gian sự kiện.
8. Kiểm tra số lượng vé còn lại.
9. Cập nhật số lượng vé đã đăng ký.
10. Tạo mã vé duy nhất.
11. Lưu vé vào collection tickets.
12. Trả kết quả thành công.
13. Hiển thị vé trong ví điện tử.

## 3.6. Luồng xác thực vé QR

```mermaid
flowchart TD
    A[Nhân viên mở X-SCAN]
    B[Quét QR hoặc nhập mã]
    C[POST /api/checkin]
    D{Mã vé tồn tại?}
    E{Vé có trạng thái valid?}
    F[Cập nhật used]
    G[Lưu lịch sử check-in]
    H[Thông báo thành công]
    I[Thông báo vé không tồn tại]
    J[Thông báo vé không hợp lệ]

    A --> B --> C --> D
    D -->|Có| E
    D -->|Không| I
    E -->|Có| F --> G --> H
    E -->|Không| J
```

## 3.7. Luồng hủy vé

- Khách hàng chọn vé của mình.
- Gửi yêu cầu hủy vé.
- Backend kiểm tra quyền sở hữu.
- Kiểm tra vé chưa sử dụng.
- Kiểm tra sự kiện chưa diễn ra.
- Chuyển trạng thái sang cancelled.
- Cập nhật lại số lượng vé.
- Hiển thị trạng thái mới.

## 3.8. Trạng thái sự kiện

| Trạng thái | Ý nghĩa |
|---|---|
| open | Sự kiện đang mở đăng ký |
| closed | Sự kiện đã đóng đăng ký |

Khả năng đăng ký còn phụ thuộc vào thời gian diễn ra và số lượng vé còn lại.

## 3.9. Trạng thái vé

| Trạng thái | Ý nghĩa |
|---|---|
| valid | Vé hợp lệ, chưa sử dụng |
| used | Vé đã được xác thực |
| cancelled | Vé đã hủy |

```mermaid
stateDiagram-v2
    [*] --> valid: Đăng ký thành công
    valid --> used: Check-in
    valid --> cancelled: Hủy vé hợp lệ
    used --> [*]
    cancelled --> [*]
```

## 3.10. Quy tắc nghiệp vụ

- Email tài khoản không được trùng.
- Mỗi vé có một mã duy nhất.
- Không phát hành vé vượt quá sức chứa.
- Số vé đã đăng ký không vượt số lượng của hạng vé.
- Không đăng ký sự kiện đã đóng hoặc đã qua thời gian diễn ra.
- Chỉ chủ sở hữu được hủy vé của mình.
- Không hủy vé đã sử dụng.
- Không check-in lại vé đã sử dụng.
- Không check-in vé đã hủy.
- Không xóa sự kiện đang có vé liên kết.
- Chỉ ADMIN được quản lý sự kiện và hạng vé.
- ADMIN và STAFF được xác thực vé.
- Giá vé do Backend xác định.
- Không tin tưởng vai trò hoặc giá vé do client tự cung cấp.

---

# PHẦN 04. DANH SÁCH CHỨC NĂNG WEBSITE VÀ ANDROID

## 4.1. Website quản trị

Website được xây dựng bằng EJS, HTML, CSS và JavaScript.

Giao diện quản trị sử dụng thanh điều hướng và các khu vực chức năng trong cùng trang quản lý.

| STT | Khu vực chức năng | Vai trò | Nội dung |
|---|---|---|---|
| 1 | Dashboard | ADMIN | Thống kê sự kiện, vé, doanh thu |
| 2 | Quản lý sự kiện | ADMIN | Danh sách, tìm kiếm, lọc |
| 3 | Biểu mẫu sự kiện | ADMIN | Thêm, sửa thông tin |
| 4 | Quản lý hạng vé | ADMIN | Giá, sức chứa, số vé |
| 5 | Khách tham dự | ADMIN | Danh sách khách và vé |
| 6 | Check-in | ADMIN/STAFF | Xác thực mã vé |
| 7 | Tài khoản | Người dùng | Thông tin và đăng xuất |

Các khu vực trên không nhất thiết là các URL độc lập. Việc nghiệm thu tiêu chí tối thiểu 5 trang chức năng cần đối chiếu với giao diện thực tế.

## 4.2. Website khách hàng

| Chức năng | Nội dung |
|---|---|
| Đăng ký | Tạo tài khoản |
| Đăng nhập | Xác thực tài khoản |
| Khám phá | Danh sách sự kiện |
| Chi tiết | Thông tin sự kiện |
| Đăng ký vé | Chọn vé và xác nhận |
| Ví điện tử | Quản lý vé và QR |
| Cá nhân | Thông tin tài khoản |

## 4.3. Ứng dụng Android

| STT | Màn hình | Chức năng |
|---|---|---|
| 1 | Login | Đăng nhập |
| 2 | X-DISCOVER | Khám phá sự kiện |
| 3 | Event Detail | Xem chi tiết |
| 4 | X-WALLET | Ví vé điện tử |
| 5 | Calendar | Lịch sự kiện |
| 6 | X-PROFILE | Thông tin cá nhân |
| 7 | X-SCAN | Kiểm tra vé QR |

## 4.4. Điều hướng Android

```mermaid
flowchart TD
    A[Login]
    B[Khám phá]
    C[Chi tiết sự kiện]
    D[Xác nhận đăng ký]
    E[Ví vé điện tử]
    F[Mã QR]
    G[Lịch sự kiện]
    H[Cá nhân]
    I[X-SCAN]

    A --> B
    B --> C --> D --> E
    E --> F
    B --> G
    B --> H
    A -->|ADMIN hoặc STAFF| I
    H -->|Đăng xuất| A
```

## 4.5. Phân công chức năng giữa hai nền tảng

Website tập trung vào:

- Quản lý sự kiện.
- Quản lý hạng vé.
- Theo dõi khách tham dự.
- Thống kê và quản trị.

Android tập trung vào:

- Khám phá sự kiện.
- Đăng ký nhận vé.
- Quản lý vé cá nhân.
- Xem lịch.
- Hiển thị và kiểm tra QR.

Hai nền tảng bổ trợ nhau và sử dụng cùng một nguồn dữ liệu.

## 4.6. Đồng bộ dữ liệu hai chiều

Website sang Mobile:

- Admin tạo hoặc cập nhật sự kiện.
- MongoDB lưu dữ liệu.
- Mobile tải lại danh sách từ REST API.

Mobile sang Website:

- Khách hàng đăng ký nhận vé.
- Backend tạo vé và cập nhật số lượng.
- Website tải lại Dashboard và danh sách khách.

Đồng bộ được thực hiện thông qua API và thao tác tải lại dữ liệu, không phải cơ chế WebSocket thời gian thực.

---

# PHẦN 05. THIẾT KẾ CƠ SỞ DỮ LIỆU MONGODB

## 5.1. Tổng quan

Tên Database: EventPassX.

Hệ thống sử dụng MongoDB Atlas để lưu trữ dữ liệu tập trung.

| Collection | Chức năng |
|---|---|
| users | Quản lý tài khoản |
| events | Quản lý sự kiện và hạng vé |
| tickets | Quản lý vé điện tử |
| logs | Lịch sử check-in |
| notifications | Cấu trúc thông báo dự phòng |
| waitlists | Cấu trúc danh sách chờ dự phòng |

Ba collection nghiệp vụ chính là events, tickets và logs.

Hai collection notifications và waitlists được chuẩn bị cho khả năng mở rộng, chưa triển khai đầy đủ chức năng trong phiên bản hiện tại.

## 5.2. Collection users

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Khóa chính |
| name | String | Họ tên |
| email | String | Email duy nhất |
| password | String | Mật khẩu đã băm |
| phone | String | Số điện thoại |
| avatar | String | Ảnh đại diện |
| role | String | admin/staff/customer |
| active | Boolean | Trạng thái tài khoản |
| lastLogin | Date | Lần đăng nhập gần nhất |
| createdAt | Date | Ngày tạo |
| updatedAt | Date | Ngày cập nhật |

Ràng buộc:

- Email không trùng.
- Họ tên và email không được bỏ trống.
- Mật khẩu đăng ký có tối thiểu 8 ký tự.
- Không lưu mật khẩu dạng văn bản thuần.
- Tài khoản đăng ký mới có vai trò customer.

## 5.3. Collection events

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã sự kiện |
| name | String | Tên sự kiện |
| category | String | Danh mục |
| description | String | Mô tả |
| fullDescription | String | Mô tả chi tiết |
| venue | String | Địa điểm |
| venueAddress | String | Địa chỉ |
| date | Date | Thời gian diễn ra |
| capacity | Number | Tổng sức chứa |
| sold | Number | Số vé đã đăng ký |
| price | Number | Giá vé |
| tier | String | Hạng vé mặc định |
| status | String | open/closed |
| image | String | Ảnh sự kiện |
| gallery | Array | Danh sách ảnh |
| organizer | String | Đơn vị tổ chức |
| tagline | String | Khẩu hiệu |
| theme | String | Chủ đề |
| schedule | Array | Lịch hoạt động |
| dressCode | String | Quy định trang phục |
| rules | Array | Nội quy |
| ticketTypes | Array | Danh sách hạng vé |
| seatingEnabled | Boolean | Bật quản lý hạng vé |
| createdBy | ObjectId | Người tạo |
| staff | Array | Nhân viên liên quan |
| createdAt | Date | Ngày tạo |
| updatedAt | Date | Ngày cập nhật |

## 5.4. Cấu trúc ticketTypes

ticketTypes là mảng tài liệu con trong collection events.

| Trường | Kiểu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã hạng vé |
| name | String | Tên hạng vé |
| zone | String | Khu vực |
| price | Number | Giá vé |
| capacity | Number | Sức chứa |
| sold | Number | Số vé đã đăng ký |
| color | String | Màu nhận diện |
| description | String | Mô tả |
| benefits | Array | Quyền lợi |
| active | Boolean | Trạng thái hoạt động |

Các hạng vé:

| Hạng vé | Giá mẫu |
|---|---:|
| STANDARD | 1.800.000 VNĐ |
| VIP | 3.500.000 VNĐ |
| PREMIUM | 6.500.000 VNĐ |
| THE ONE | 12.500.000 VNĐ |

Giá thực tế của từng sự kiện có thể được quản trị viên điều chỉnh.

## 5.5. Collection tickets

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã bản ghi vé |
| event | ObjectId | Tham chiếu events |
| user | ObjectId | Tham chiếu users |
| code | String | Mã vé duy nhất |
| orderCode | String | Mã đơn đăng ký |
| ticketTypeId | ObjectId | Mã hạng vé |
| tier | String | Hạng vé |
| zone | String | Khu vực |
| price | Number | Giá tại thời điểm đăng ký |
| status | String | valid/used/cancelled |
| checkedAt | Date | Thời gian xác thực |
| checkedBy | ObjectId | Người xác thực |
| cancelledAt | Date | Thời gian hủy |
| createdAt | Date | Ngày tạo |
| updatedAt | Date | Ngày cập nhật |

Giá vé được lưu tại thời điểm đăng ký để không phụ thuộc vào việc điều chỉnh giá sự kiện sau này.

## 5.6. Collection logs

| Trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| _id | ObjectId | Mã nhật ký |
| ticket | ObjectId | Vé được kiểm tra |
| staff | ObjectId | Người kiểm tra |
| event | ObjectId | Sự kiện |
| action | String | Loại thao tác |
| result | String | success/failed |
| message | String | Nội dung kết quả |
| at | Date | Thời gian thao tác |

## 5.7. Collection notifications

| Trường | Kiểu dữ liệu |
|---|---|
| _id | ObjectId |
| user | ObjectId |
| event | ObjectId |
| title | String |
| message | String |
| type | String |
| read | Boolean |

Collection dự phòng cho chức năng thông báo.

## 5.8. Collection waitlists

| Trường | Kiểu dữ liệu |
|---|---|
| _id | ObjectId |
| event | ObjectId |
| user | ObjectId |
| status | String |
| notifiedAt | Date |

Collection dự phòng cho danh sách chờ khi sự kiện hết vé.

## 5.9. Quan hệ dữ liệu

```mermaid
erDiagram
    USERS ||--o{ TICKETS : owns
    EVENTS ||--o{ TICKETS : contains
    EVENTS ||--o{ TICKET_TYPES : embeds
    TICKETS ||--o{ LOGS : records
    USERS ||--o{ LOGS : verifies
    EVENTS ||--o{ LOGS : relates
    USERS ||--o{ NOTIFICATIONS : receives
    USERS ||--o{ WAITLISTS : joins
    EVENTS ||--o{ WAITLISTS : contains
```

TICKET_TYPES trong sơ đồ là cấu trúc nhúng của events, không phải collection độc lập.

## 5.10. Validation và chỉ mục

- Unique index đối với users.email.
- Unique index đối với tickets.code.
- Unique compound index đối với waitlists.event và waitlists.user.
- Kiểm tra ObjectId trước khi truy vấn.
- Kiểm tra dữ liệu bắt buộc.
- Sức chứa phải là số nguyên dương.
- Giá vé không âm.
- Số vé đã đăng ký không vượt sức chứa.
- Tổng sức chứa các hạng vé phải phù hợp với sức chứa sự kiện khi bật quản lý hạng vé.
- Kiểm tra quyền sở hữu trước khi hủy vé.

Backend sử dụng cập nhật có điều kiện để hạn chế đăng ký vượt số lượng và xác thực trùng vé.

Các thao tác liên quan nhiều collection hiện chưa sử dụng transaction hoàn chỉnh. Đây là điểm cần cải thiện để tăng tính nhất quán khi xảy ra lỗi cơ sở dữ liệu.

## 5.11. Dữ liệu sự kiện mẫu

| STT | Sự kiện |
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

Các sự kiện được tạo bằng dữ liệu giả lập phục vụ kiểm thử.

---

# PHẦN 06. THIẾT KẾ REST API CONTRACT

## 6.1. Base URL

Môi trường triển khai:

https://eventpass-x.onrender.com/api

Môi trường Local:

http://localhost:3000/api

## 6.2. Quy ước API

- Sử dụng HTTP và HTTPS.
- Dữ liệu trao đổi dưới dạng JSON.
- Sử dụng ObjectId để xác định tài nguyên.
- GET dùng để đọc dữ liệu.
- POST dùng để tạo dữ liệu hoặc thực hiện nghiệp vụ.
- PUT dùng để cập nhật.
- DELETE dùng để xóa.
- API bảo vệ sử dụng Bearer Token JWT.

Header:

```http
Content-Type: application/json
Authorization: Bearer {{token}}
```

Các API công khai như health, register, login và xem sự kiện không bắt buộc gửi token.

## 6.3. Danh sách 17 API

| STT | Method | Endpoint | Quyền |
|---|---|---|---|
| 01 | GET | /health | Công khai |
| 02 | POST | /auth/register | Công khai |
| 03 | POST | /auth/login | Công khai |
| 04 | GET | /events | Công khai |
| 05 | GET | /events/:id | Công khai |
| 06 | GET | /events/:id/ticket-types | Công khai |
| 07 | POST | /events | ADMIN |
| 08 | PUT | /events/:id | ADMIN |
| 09 | PUT | /events/:id/ticket-types | ADMIN |
| 10 | POST | /events/:id/book | CUSTOMER |
| 11 | GET | /tickets | Đã đăng nhập |
| 12 | PUT | /tickets/:id/cancel | CUSTOMER |
| 13 | POST | /checkin | ADMIN/STAFF |
| 14 | GET | /checkin/history | ADMIN |
| 15 | GET | /stats | ADMIN |
| 16 | GET | /guests | ADMIN |
| 17 | DELETE | /events/:id | ADMIN |

## 6.4. API 01 - Kiểm tra hệ thống

Method: GET

Endpoint: /api/health

Input: Không yêu cầu.

Response thành công: HTTP 200.

```json
{
  "success": true,
  "project": "EVENTPASS X",
  "edition": "LUXE REBEL",
  "database": "Connected",
  "message": "Hệ thống đang hoạt động"
}
```

## 6.5. API 02 - Đăng ký khách hàng

Method: POST

Endpoint: /api/auth/register

Request Body mẫu:

```json
{
  "name": "Khach hang demo",
  "email": "customer@example.com",
  "phone": "0900000000",
  "password": "DemoPassword123"
}
```

Response: Thông báo thành công và thông tin tài khoản, không trả mật khẩu.

Lỗi cần kiểm tra:

- 400: Dữ liệu không hợp lệ.
- 409: Email đã tồn tại.

## 6.6. API 03 - Đăng nhập

Method: POST

Endpoint: /api/auth/login

Request Body:

```json
{
  "email": "{{email}}",
  "password": "{{password}}"
}
```

Response mẫu:

```json
{
  "success": true,
  "token": "<JWT_TOKEN>",
  "id": "<USER_ID>",
  "name": "EVENTPASS X ADMIN",
  "email": "admin@eventpass.local",
  "role": "admin"
}
```

Lỗi cần kiểm tra:

- 400: Thiếu dữ liệu.
- 401: Thông tin đăng nhập không đúng.
- 403: Tài khoản không hoạt động.

## 6.7. API 04 - Danh sách sự kiện

Method: GET

Endpoint: /api/events

Input: Không yêu cầu.

Output: Mảng JSON chứa các sự kiện.

Các thông tin chính:

- _id.
- name.
- category.
- venue.
- date.
- capacity.
- sold.
- remaining.
- price.
- status.
- ticketTypes.
- canBook.

Tìm kiếm và lọc trên giao diện sử dụng dữ liệu sự kiện nhận từ API.

## 6.8. API 05 - Chi tiết sự kiện

Method: GET

Endpoint: /api/events/:id

Path Parameter:

- id: ObjectId của sự kiện.

Output: Thông tin chi tiết sự kiện.

Lỗi cần kiểm tra:

- 400: ID sai định dạng.
- 404: Sự kiện không tồn tại.

## 6.9. API 06 - Danh sách hạng vé

Method: GET

Endpoint: /api/events/:id/ticket-types

Output:

- eventId.
- eventName.
- seatingEnabled.
- ticketTypes.

Mỗi hạng vé chứa tên, giá, sức chứa, số lượng đã đăng ký và số lượng còn lại.

## 6.10. API 07 - Thêm sự kiện

Method: POST

Endpoint: /api/events

Quyền: ADMIN.

Request Body mẫu:

```json
{
  "name": "REBEL FEST DEMO",
  "category": "Âm nhạc",
  "venue": "Nha Trang, Khánh Hòa",
  "date": "2027-12-30T12:00:00.000Z",
  "capacity": 200,
  "price": 1800000,
  "tier": "STANDARD",
  "status": "open",
  "description": "Sự kiện kiểm thử",
  "seatingEnabled": true
}
```

Output: Sự kiện mới được tạo.

Lỗi cần kiểm tra:

- 400: Dữ liệu không hợp lệ.
- 401: Chưa xác thực.
- 403: Không có quyền.

Ngày trong ví dụ cần được thay bằng thời gian tương lai phù hợp khi kiểm thử.

## 6.11. API 08 - Cập nhật sự kiện

Method: PUT

Endpoint: /api/events/:id

Quyền: ADMIN.

Request Body mẫu:

```json
{
  "name": "REBEL FEST UPDATED",
  "description": "Thông tin sự kiện đã cập nhật",
  "status": "open"
}
```

Response: Thông tin sự kiện sau cập nhật.

Không cho phép giảm sức chứa xuống thấp hơn số vé đã đăng ký.

## 6.12. API 09 - Cập nhật hạng vé

Method: PUT

Endpoint: /api/events/:id/ticket-types

Quyền: ADMIN.

Request Body mẫu:

```json
{
  "ticketTypes": [
    {
      "name": "STANDARD",
      "price": 1800000,
      "capacity": 80,
      "active": true
    },
    {
      "name": "VIP",
      "price": 3500000,
      "capacity": 60,
      "active": true
    },
    {
      "name": "PREMIUM",
      "price": 6500000,
      "capacity": 40,
      "active": true
    },
    {
      "name": "THE ONE",
      "price": 12500000,
      "capacity": 20,
      "active": true
    }
  ]
}
```

Output: Sự kiện với danh sách hạng vé đã cập nhật.

Ràng buộc:

- Không trùng tên hạng vé.
- Không đặt giá âm.
- Sức chứa không nhỏ hơn số vé đã đăng ký.
- Các hạng vé phải phù hợp với cấu hình hiện có.

## 6.13. API 10 - Đăng ký nhận vé

Method: POST

Endpoint: /api/events/:id/book

Quyền: CUSTOMER.

Request Body mẫu:

```json
{
  "tier": "STANDARD",
  "quantity": 2
}
```

Response thành công: HTTP 201.

Các trường kết quả chính:

- success.
- message.
- orderCode.
- eventName.
- quantity.
- tier.
- zone.
- unitPrice.
- total.
- remaining.
- paymentStatus.
- ticket.
- tickets.

Giá và số lượng còn lại được Backend xác định.

Lỗi cần kiểm tra:

- Chưa đăng nhập.
- Không có quyền.
- Sự kiện không tồn tại.
- Sự kiện đã đóng hoặc đã diễn ra.
- Hết vé.
- Số lượng không hợp lệ.

## 6.14. API 11 - Danh sách vé cá nhân

Method: GET

Endpoint: /api/tickets

Authorization: Bearer Token.

Output: Danh sách vé thuộc tài khoản hiện tại.

Thông tin chính:

- Mã vé.
- Thông tin sự kiện.
- Hạng vé.
- Giá vé.
- Trạng thái.
- Thời gian đăng ký.

## 6.15. API 12 - Hủy vé

Method: PUT

Endpoint: /api/tickets/:id/cancel

Quyền: CUSTOMER.

Input: ID vé.

Output: Kết quả hủy vé.

Điều kiện:

- Vé thuộc tài khoản hiện tại.
- Vé có trạng thái valid.
- Sự kiện chưa diễn ra.

Sau khi hủy, số lượng vé được cập nhật lại.

## 6.16. API 13 - Xác thực vé QR

Method: POST

Endpoint: /api/checkin

Quyền: ADMIN hoặc STAFF.

Request Body:

```json
{
  "code": "{{ticket_code}}"
}
```

Response mẫu rút gọn:

```json
{
  "success": true,
  "message": "Xác thực vé thành công",
  "eventName": "SOLE CULTURE",
  "tier": "STANDARD",
  "status": "used"
}
```

Vé đã sử dụng hoặc đã hủy không được xác thực lại.

## 6.17. API 14 - Lịch sử check-in

Method: GET

Endpoint: /api/checkin/history

Quyền: ADMIN.

Output: Danh sách lịch sử xác thực, bao gồm:

- Vé.
- Nhân viên.
- Sự kiện.
- Kết quả.
- Thời gian.

## 6.18. API 15 - Thống kê Dashboard

Method: GET

Endpoint: /api/stats

Quyền: ADMIN.

Output gồm:

- totalEvents.
- totalTickets.
- totalCustomers.
- totalUsed.
- totalCancelled.
- totalRevenue.
- totalCapacity.
- totalSold.
- remaining.
- occupancy.
- tierStats.
- eventStats.
- inventory.

Doanh thu là số liệu mô phỏng, không phải giao dịch tài chính thật.

## 6.19. API 16 - Danh sách khách tham dự

Method: GET

Endpoint: /api/guests

Quyền: ADMIN.

Output: Danh sách vé kết hợp thông tin khách hàng và sự kiện.

## 6.20. API 17 - Xóa sự kiện

Method: DELETE

Endpoint: /api/events/:id

Quyền: ADMIN.

Response thành công:

```json
{
  "success": true,
  "message": "Xóa sự kiện thành công."
}
```

Không xóa sự kiện có vé liên kết.

## 6.21. Quy ước mã HTTP

| Mã | Ý nghĩa |
|---|---|
| 200 | Yêu cầu thành công |
| 201 | Tạo tài nguyên thành công |
| 400 | Dữ liệu không hợp lệ |
| 401 | Chưa xác thực hoặc token không hợp lệ |
| 403 | Không có quyền truy cập |
| 404 | Không tìm thấy tài nguyên |
| 409 | Xung đột dữ liệu hoặc nghiệp vụ |
| 500 | Lỗi máy chủ |

Mã lỗi cụ thể cần đối chiếu với response thực tế của từng endpoint.

Các JSON trong phần này là ví dụ minh họa contract; dữ liệu động như ID, token, thời gian và thông báo có thể khác khi chạy.

## 6.22. Postman Collection

Bộ kiểm thử gồm 17 REST API.

[EventPassX.postman_collection.json](postman/EventPassX.postman_collection.json)

Hướng dẫn:

1. Mở Postman.
2. Chọn Import.
3. Chọn file JSON.
4. Cấu hình tài khoản demo.
5. Đăng nhập để lấy token.
6. Thực hiện từng API.
7. Kiểm tra response và dữ liệu MongoDB.

Không lưu token hoặc mật khẩu thật trong Collection công khai.

---

# PHẦN 07. THIẾT KẾ GIAO DIỆN

## 7.1. Phong cách thiết kế

Tên nhận diện: EVENTPASS X - LUXE REBEL.

Giao diện lấy cảm hứng từ thời trang đường phố, nghệ thuật graffiti và phong cách trình bày sự kiện cao cấp.

Đặc điểm:

- Nền tối.
- Điểm nhấn vàng kim.
- Tiêu đề lớn.
- Họa tiết graffiti.
- Biểu tượng nhận diện riêng.
- Các thẻ sự kiện rõ ràng.
- Nút thao tác nổi bật.
- Giao diện tiếng Việt kết hợp tên thương hiệu tiếng Anh.

## 7.2. Bảng màu định hướng

| Màu | Mã màu |
|---|---|
| Đen Obsidian | #0A0A0A |
| Trắng Daisy | #F5F3EB |
| Đỏ Rebel | #E32636 |
| Vàng Daisy | #FFD42A |
| Bạc Chrome | #C0C0C0 |
| Vàng Champagne | #BDA477 |
| Xanh Electric | #2454E6 |

## 7.3. Wireframe Website

```text
+------------------------------------------------------+
| EVENTPASS X                  ADMIN          Tài khoản |
+----------------+-------------------------------------+
| Dashboard      | TỔNG QUAN HỆ THỐNG                  |
| Sự kiện        |                                     |
| Khách tham dự  | [Sự kiện] [Vé] [Khách] [Doanh thu] |
| Check-in       |                                     |
| Tài khoản      | THỐNG KÊ HẠNG VÉ                    |
| Đăng xuất      |                                     |
|                | DANH SÁCH SỰ KIỆN                   |
|                | [Tìm kiếm] [Lọc] [+ Thêm]           |
|                |                                     |
|                | Tên | Ngày | Vé | Sửa | Xóa         |
+----------------+-------------------------------------+
```

## 7.4. Wireframe Mobile - Đăng nhập

```text
+-----------------------------+
| EVENTPASS X                 |
| LUXE REBEL                  |
|                             |
| LIVE DIFFERENTLY.           |
|                             |
| Đăng nhập                   |
| [Email                    ] |
| [Mật khẩu                 ] |
|                             |
| [       ĐĂNG NHẬP         ] |
+-----------------------------+
```

## 7.5. Wireframe Mobile - Khám phá

```text
+-----------------------------+
| EVENTPASS X                 |
| NO LABEL. NO LIMIT.         |
|                             |
| Xin chào, khách hàng        |
| [Tìm kiếm sự kiện         ] |
|                             |
| [Tất cả] [Nhạc] [Thời trang]|
|                             |
| Sự kiện nổi bật             |
| BREAK THE RULES             |
| [Xem chi tiết]              |
|                             |
| Khám phá | Ví | Lịch | Tôi  |
+-----------------------------+
```

## 7.6. Wireframe Mobile - Chi tiết

```text
+-----------------------------+
| EVENTPASS X                 |
|                             |
| SOLE CULTURE                |
|                             |
| Chi tiết sự kiện            |
| Địa điểm                    |
| Thời gian                   |
| Số vé còn lại               |
| Giá vé                      |
|                             |
| [    ĐĂNG KÝ NHẬN VÉ      ] |
| [    QUAY LẠI             ] |
+-----------------------------+
```

## 7.7. Wireframe Mobile - Ví điện tử

```text
+-----------------------------+
| EVENTPASS X                 |
| THE COLLECTOR.              |
|                             |
| SOLE CULTURE                |
| STANDARD                    |
| VÉ HỢP LỆ                   |
|                             |
|        [ MÃ QR ]            |
|                             |
| Xuất trình QR khi tham dự   |
| [        HỦY VÉ           ] |
+-----------------------------+
```

## 7.8. Wireframe Mobile - X-SCAN

```text
+-----------------------------+
| EVENTPASS X                 |
| X-SCAN                      |
|                             |
| Kiểm tra vé QR              |
|                             |
| [    CAMERA QUÉT QR       ] |
|                             |
| [Nhập mã vé thủ công      ] |
| [      XÁC THỰC VÉ        ] |
| [      QUÉT TIẾP THEO     ] |
+-----------------------------+
```

## 7.9. Component, Props, State và Hooks

Ứng dụng sử dụng React Native để xây dựng các thành phần giao diện.

Các nhóm thành phần:

- Tiêu đề thương hiệu.
- Nút thao tác.
- Thẻ sự kiện.
- Thẻ vé điện tử.
- Ô nhập liệu.
- Thanh điều hướng.
- Màn hình camera.
- Hộp thoại xác nhận.

Props được sử dụng để truyền dữ liệu hiển thị và hành động giữa các thành phần.

State được sử dụng để quản lý:

- Tài khoản hiện tại.
- Token xác thực.
- Màn hình đang hiển thị.
- Danh sách sự kiện.
- Sự kiện được chọn.
- Danh sách vé.
- Nội dung tìm kiếm.
- Danh mục lọc.
- Trạng thái thao tác.

Hooks hỗ trợ quản lý state và vòng đời của dữ liệu.

Mã nguồn Mobile hiện tập trung chủ yếu trong App.js. Việc tách thêm component, hooks và services thành các module riêng là hướng cải thiện cấu trúc.

## 7.10. Tính năng thiết bị

Ứng dụng sử dụng expo-camera để hỗ trợ:

- Yêu cầu quyền camera.
- Mở giao diện camera.
- Nhận dữ liệu mã QR.
- Gửi mã vé đến Backend.
- Hiển thị kết quả xác thực.

Ngoài camera, hệ thống hỗ trợ nhập mã vé thủ công để kiểm thử.

Camera đã được mở trên môi trường Expo giả lập. Khả năng quét QR thực tế cần được kiểm thử bổ sung trên thiết bị Android.

## 7.11. Trạng thái giao diện

Các tình huống cần xử lý:

- Đang tải dữ liệu.
- Không có sự kiện.
- Không có vé.
- Không kết nối được máy chủ.
- Đăng nhập thất bại.
- Vé không hợp lệ.
- Thao tác thành công.
- Thao tác bị hủy.

Các tình huống mất mạng, dữ liệu rỗng và lỗi thiết bị cần được kiểm thử đầy đủ trước nghiệm thu.

---

# PHẦN 08. KIẾN TRÚC VÀ TỔ CHỨC MÃ NGUỒN

## 8.1. Kiến trúc tổng thể

```mermaid
flowchart LR
    W[Website EJS HTML CSS JS]
    M[Android React Native Expo]
    A[REST API HTTPS]
    R[Express Routes]
    MW[Middleware JWT Role]
    C[Controllers]
    MD[Mongoose Models]
    DB[(MongoDB Atlas)]

    W --> A
    M --> A
    A --> R --> MW --> C --> MD --> DB
```

## 8.2. Mô hình MVC

### Model

Chịu trách nhiệm định nghĩa schema, kiểu dữ liệu, quan hệ và thao tác với MongoDB.

File chính:

backend/models/index.js

### View

Chịu trách nhiệm hiển thị giao diện Website.

Thư mục:

backend/views/

backend/public/

### Controller

Chịu trách nhiệm tiếp nhận yêu cầu, xử lý nghiệp vụ và trả response.

File chính:

backend/controllers/api.js

### Route

Định nghĩa endpoint, phương thức HTTP và liên kết controller.

File chính:

backend/routes/api.js

### Middleware

Kiểm tra token và quyền truy cập trước khi thực hiện nghiệp vụ.

File chính:

backend/middleware/auth.js

## 8.3. Cấu trúc Repository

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
├── README.md
└── DOC.md
```

APK được lưu riêng trên Google Drive.

## 8.4. Luồng xử lý một request

Ví dụ khách hàng đăng ký nhận vé:

```mermaid
sequenceDiagram
    participant UI as Mobile
    participant R as Route
    participant M as Middleware
    participant C as Controller
    participant DB as MongoDB

    UI->>R: POST /events/:id/book
    R->>M: Kiểm tra JWT và role
    M->>C: Cho phép xử lý
    C->>DB: Kiểm tra sự kiện và sức chứa
    C->>DB: Cập nhật số lượng và tạo vé
    DB-->>C: Kết quả
    C-->>UI: JSON 201
    UI->>UI: Cập nhật giao diện ví vé
```

## 8.5. Công nghệ sử dụng

| Công nghệ | Vai trò |
|---|---|
| NodeJS | Môi trường chạy Backend |
| ExpressJS | Web Server và REST API |
| MongoDB Atlas | Cơ sở dữ liệu Cloud |
| Mongoose | Schema và truy vấn |
| EJS | Template Engine |
| HTML/CSS/JS | Giao diện Website |
| React Native | Giao diện Mobile |
| Expo | Môi trường phát triển Mobile |
| Expo Camera | Quét QR |
| React Native QRCode SVG | Hiển thị QR |
| JWT | Xác thực |
| bcryptjs | Băm mật khẩu |
| dotenv | Biến môi trường |
| Postman | Kiểm thử API |
| Render | Hosting HTTPS |
| EAS Build | Build APK |
| GitHub | Quản lý mã nguồn |

## 8.6. Bảo mật hệ thống

- Băm mật khẩu bằng bcryptjs.
- Sử dụng JWT có thời hạn.
- Kiểm tra chữ ký token.
- Kiểm tra vai trò tại Backend.
- Kiểm tra quyền sở hữu vé.
- Kiểm tra dữ liệu đầu vào.
- Sử dụng HTTPS trên môi trường triển khai.
- Tách thông tin kết nối database khỏi mã nguồn.
- Không đưa file .env thật lên GitHub.
- Không đưa JWT Token thật vào tài liệu công khai.

Cần kiểm tra bổ sung phương thức lưu token trên Mobile, xử lý token hết hạn và thay các thông tin bí mật từng xuất hiện trong quá trình kiểm thử.

## 8.7. Cấu hình môi trường

File .env.example:

```env
PORT=3000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
JWT_SECRET=YOUR_SECRET_KEY
ADMIN_PASSWORD=YOUR_ADMIN_PASSWORD
```

File .env thật chỉ sử dụng trong môi trường chạy ứng dụng.

## 8.8. Cấu hình Mobile

File mobile/config.js:

```javascript
export const API = 'https://eventpass-x.onrender.com/api';
```

Ứng dụng Mobile kết nối Backend thông qua REST API, không kết nối trực tiếp MongoDB.

---

# PHẦN 09. KẾ HOẠCH THỰC HIỆN VÀ KIỂM THỬ

## 9.1. Kế hoạch theo giai đoạn

| Giai đoạn | Nội dung | Kết quả |
|---|---|---|
| 1 | Phân tích bài toán và vai trò | Xác định nghiệp vụ |
| 2 | Thiết kế MongoDB | Xây dựng schema |
| 3 | Xây dựng Backend MVC | Express và Controllers |
| 4 | Xây dựng REST API | 17 endpoint |
| 5 | Kiểm thử Postman | Bộ Collection |
| 6 | Xây dựng Website | Giao diện quản trị |
| 7 | Xây dựng Mobile | React Native |
| 8 | Tích hợp hệ thống | Dùng chung REST API |
| 9 | Chuyển dữ liệu Atlas | Database Cloud |
| 10 | Triển khai Render | Website HTTPS |
| 11 | Build Android | File APK |
| 12 | Hoàn thiện tài liệu | README và DOC |
| 13 | Nghiệm thu | Kiểm thử và video |

## 9.2. Các điều chỉnh trong quá trình thực hiện

- Hoàn thiện nhận diện EVENTPASS X - LUXE REBEL.
- Bổ sung giao diện graffiti.
- Bổ sung nhiều hạng vé.
- Bổ sung thông tin chi tiết sự kiện.
- Bổ sung ví vé điện tử.
- Bổ sung mã QR.
- Bổ sung chức năng hủy vé.
- Bổ sung giao diện X-SCAN.
- Chuyển MongoDB Local sang MongoDB Atlas.
- Chuyển API Mobile sang URL Render.
- Build APK bằng Expo EAS.
- Tạo Postman Collection phục vụ bàn giao.

## 9.3. Kịch bản kiểm thử

Quy ước:

- PASS: Có kết quả thực hiện thành công.
- PARTIAL: Đã thực hiện một phần.
- PENDING: Chưa có đủ minh chứng.
- FAIL: Đã kiểm thử nhưng không đạt.

| Mã | Tình huống | Kết quả mong đợi | Trạng thái |
|---|---|---|---|
| T01 | Kiểm tra API Health | HTTP 200 | PASS |
| T02 | Đăng ký tài khoản | Tạo tài khoản | PASS |
| T03 | Đăng nhập khách hàng | Đúng vai trò | PASS |
| T04 | Đăng nhập Admin | Đúng vai trò | PASS |
| T05 | Xem danh sách sự kiện | Hiển thị dữ liệu | PASS |
| T06 | Xem chi tiết sự kiện | Hiển thị thông tin | PASS |
| T07 | Thêm sự kiện | Tạo bản ghi mới | PASS |
| T08 | Sửa sự kiện | Dữ liệu thay đổi | PARTIAL |
| T09 | Cập nhật hạng vé | Cập nhật giá và sức chứa | PASS qua API |
| T10 | Đăng ký nhận vé | Tạo vé điện tử | PASS |
| T11 | Xem ví vé | Hiển thị vé cá nhân | PASS |
| T12 | Hủy vé | Trạng thái cancelled | PASS qua API |
| T13 | Hiển thị QR | Hiển thị mã vé | PASS |
| T14 | Xác thực vé qua API | Trạng thái used | PASS |
| T15 | Xem lịch sử check-in | Hiển thị nhật ký | PASS |
| T16 | Xem Dashboard | Hiển thị thống kê | PASS |
| T17 | Xóa sự kiện thử | Xóa thành công | PASS |
| T18 | Đăng nhập sai mật khẩu | Từ chối đăng nhập | PENDING |
| T19 | Thiếu JWT | Từ chối truy cập | PENDING |
| T20 | Sai quyền truy cập | Từ chối thao tác | PENDING |
| T21 | Đăng ký vượt sức chứa | Không tạo vé vượt giới hạn | PENDING |
| T22 | Quét lại vé đã dùng | Từ chối xác thực | PENDING |
| T23 | Xóa sự kiện có vé | Từ chối xóa | PENDING |
| T24 | Mất kết nối Internet | Hiển thị lỗi phù hợp | PENDING |
| T25 | Mở camera | Camera được kích hoạt | PASS trên giả lập |
| T26 | Quét QR bằng camera thật | Xác thực thành công | PENDING |
| T27 | Kết nối MongoDB Atlas | Connected | PASS |
| T28 | Website Render | Truy cập HTTPS | PASS |
| T29 | Build APK | Build Succeeded | PASS |
| T30 | Cài APK trên Android | Ứng dụng chạy | PENDING |
| T31 | Import Postman Collection | Hiển thị đủ 17 API | PASS |
| T32 | Web sang Mobile | Mobile thấy sự kiện mới | PENDING |
| T33 | Mobile sang Web | Web thấy vé mới | PARTIAL |
| T34 | CRUD Mobile đầy đủ | Tạo, đọc, sửa, xóa nghiệp vụ | PARTIAL |

Ứng dụng hiện hỗ trợ đăng ký, đọc và hủy vé. Chức năng chỉnh sửa vé độc lập và xóa vật lý chưa được triển khai.

## 9.4. Kiểm thử liên nền tảng

### Kịch bản 1 - Đăng nhập chung

- Sử dụng cùng tài khoản trên Website và Mobile.
- Kiểm tra thông tin và vai trò.

### Kịch bản 2 - Website sang Mobile

- Admin tạo một sự kiện có ngày trong tương lai.
- Mobile tải lại danh sách.
- Kiểm tra sự kiện vừa tạo.

### Kịch bản 3 - Mobile sang Website

- Khách hàng đăng ký nhận vé trên Mobile.
- Mở Website quản trị.
- Tải lại Dashboard và danh sách khách.
- Đối chiếu dữ liệu mới.

### Kịch bản 4 - Xác thực QR

- Khách hàng mở ví vé.
- Hiển thị mã QR.
- Admin hoặc Staff mở X-SCAN.
- Quét QR hoặc nhập mã vé.
- Kiểm tra trạng thái used.
- Thử xác thực lại để kiểm tra chống trùng.

### Kịch bản 5 - Phân quyền

- Đăng nhập bằng CUSTOMER.
- Gọi API thêm sự kiện.
- Kiểm tra Backend từ chối yêu cầu.

### Kịch bản 6 - Kiểm thử lỗi

- Thử sai mật khẩu.
- Thử ID không hợp lệ.
- Thử hủy vé đã sử dụng.
- Thử đăng ký sự kiện hết vé.
- Thử mất kết nối mạng.

Các kịch bản chưa có minh chứng đầy đủ cần được thực hiện khi nghiệm thu trực tiếp.

---

# PHẦN 10. TRIỂN KHAI VÀ HƯỚNG DẪN SỬ DỤNG

## 10.1. Triển khai MongoDB Atlas

Database: EventPassX.

Dữ liệu được chuyển từ MongoDB Local sang MongoDB Atlas bằng MongoDB Database Tools.

Quá trình:

1. Sao lưu database Local bằng mongodump.
2. Tạo database trên Atlas.
3. Khôi phục dữ liệu bằng mongorestore.
4. Cấu hình MONGO_URI.
5. Khởi động Backend.
6. Kiểm tra API Health.

## 10.2. Triển khai Render

| Thông tin | Cấu hình |
|---|---|
| Service | eventpass-x |
| Runtime | Node |
| Branch | main |
| Root Directory | backend |
| Build Command | npm ci |
| Start Command | npm start |
| Hosting | Render Free |

Website:

https://eventpass-x.onrender.com

API Health:

https://eventpass-x.onrender.com/api/health

REST API:

https://eventpass-x.onrender.com/api

Render Free có thể cần thời gian khởi động lại sau khi không sử dụng.

## 10.3. Chạy Backend Local

```bash
git clone https://github.com/dianh2456/FinalExam.git
cd FinalExam/backend
npm install
```

Tạo file .env dựa trên .env.example.

Nếu sử dụng database thử nghiệm mới, có thể khởi tạo dữ liệu mẫu bằng:

```bash
node seed.js
```

Không chạy seed tùy tiện trên database đang sử dụng để nghiệm thu.

Khởi động:

```bash
npm start
```

Website Local:

http://localhost:3000

## 10.4. Chạy Mobile bằng Expo

```bash
cd FinalExam/mobile
npm install
npx expo start
```

Hoặc:

```bash
npx expo start --tunnel
```

Có thể sử dụng Expo Go khi SDK tương thích.

## 10.5. Build Android APK

Cấu hình eas.json:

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

Lệnh Build:

```bash
eas build --platform android --profile preview
```

Kết quả: Build Succeeded.

## 10.6. Liên kết Expo

[Expo Project EVENTPASS X](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x)

[EAS Android Build](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x/builds/9f65909b-0267-49c2-9d00-9a35015903ae)

## 10.7. Tải APK

[Tải EventPassX.apk](https://drive.google.com/file/d/1slFQF_zuxJ6Mto5JjaGV0HEMz1BpUfIl/view)

Hướng dẫn cài đặt:

1. Mở liên kết trên Android.
2. Tải file APK.
3. Mở file đã tải.
4. Cho phép cài đặt nếu được yêu cầu.
5. Cài đặt ứng dụng.
6. Mở ứng dụng và đăng nhập.

APK chỉ hỗ trợ Android, không cài trực tiếp trên iPhone.

## 10.8. Tài khoản trình diễn

| Vai trò | Email | Mật khẩu |
|---|---|---|
| ADMIN | admin@eventpass.local | Cung cấp khi bảo vệ |
| STAFF | staff@eventpass.local | Cung cấp khi bảo vệ |
| CUSTOMER | Tài khoản demo được đăng ký | Cung cấp khi bảo vệ |

Không công khai mật khẩu đang sử dụng hoặc thông tin bí mật của hệ thống.

---

# PHẦN 11. HÌNH ẢNH MINH CHỨNG

## 11.1. Kiểm thử REST API

### Ảnh 01 - Kiểm tra hệ thống

![API Health](screenshots/01-api-health.png)

### Ảnh 02 - Đăng ký tài khoản

![Register](screenshots/02-api-register.png)

### Ảnh 03 - Đăng nhập

![Login](screenshots/03-api-login.png)

### Ảnh 04 - Danh sách sự kiện

![Events](screenshots/04-api-events.png)

### Ảnh 05 - Chi tiết sự kiện

![Event Detail](screenshots/05-api-event-detail.png)

### Ảnh 06 - Danh sách hạng vé

![Ticket Types](screenshots/06-api-ticket-types.png)

### Ảnh 07 - Thêm sự kiện

![Create Event](screenshots/07-api-create-event.png)

### Ảnh 08 - Cập nhật sự kiện

![Update Event](screenshots/08-api-update-event.png)

### Ảnh 09 - Cập nhật hạng vé

![Update Ticket Types](screenshots/09-api-update-ticket-types.png)

### Ảnh 10 - Đăng ký nhận vé

![Book Ticket](screenshots/10-api-book-ticket.png)

### Ảnh 11 - Danh sách vé

![My Tickets](screenshots/11-api-my-tickets.png)

### Ảnh 12 - Hủy vé

![Cancel Ticket](screenshots/12-api-cancel-ticket.png)

### Ảnh 13 - Xác thực vé

![Check-in](screenshots/13-api-checkin.png)

### Ảnh 14 - Lịch sử check-in

![Check-in History](screenshots/14-api-checkin-history.png)

### Ảnh 15 - Thống kê Dashboard

![Statistics](screenshots/15-api-stats.png)

### Ảnh 16 - Danh sách khách tham dự

![Guests](screenshots/16-api-guests.png)

### Ảnh 17 - Xóa sự kiện

![Delete Event](screenshots/17-api-delete-event.png)

## 11.2. Cơ sở dữ liệu và triển khai

### Ảnh 18 - MongoDB Local

![MongoDB Local](screenshots/18-mongodb-local.png)

### Ảnh 19 - MongoDB Atlas

![MongoDB Atlas](screenshots/19-mongodb-atlas.png)

### Ảnh 20 - Kết nối Atlas

![Atlas Health](screenshots/20-api-atlas-health.png)

### Ảnh 21 - Triển khai Render

![Render Deploy](screenshots/21-render-deploy-success.png)

### Ảnh 22 - API Render

![Render Health](screenshots/22-api-render-health.png)

### Ảnh 23 - Website Dashboard

![Website Dashboard](screenshots/23-website-render-dashboard.png)

### Ảnh 24 - Build APK

![EAS Build](screenshots/24-eas-build-success.png)

## 11.3. Ứng dụng Mobile

### Ảnh 25 - Đăng nhập Mobile

![Mobile Login](screenshots/25-mobile-login.png)

### Ảnh 26 - Trang chủ Mobile

![Mobile Home](screenshots/26-mobile-home.png)

### Ảnh 27 - Chi tiết sự kiện

![Mobile Event Detail](screenshots/27-mobile-event-detail.png)

### Ảnh 28 - Xác nhận đăng ký vé

![Mobile Booking](screenshots/28-mobile-book-ticket.png)

### Ảnh 29 - Đăng ký thành công

![Booking Success](screenshots/29-mobile-booking-success.png)

### Ảnh 30 - Danh sách vé

![Mobile Tickets](screenshots/30-mobile-my-tickets.png)

### Ảnh 31 - Vé điện tử QR

![QR Ticket](screenshots/31-mobile-ticket-qr.png)

### Ảnh 32 - Thông tin cá nhân

![Profile](screenshots/32-mobile-profile.png)

### Ảnh 33 - Giao diện kiểm tra QR

![Camera](screenshots/33-mobile-staff-scan.png)

### Ảnh 34 - Minh chứng chức năng xác thực vé

![Check-in](screenshots/34-mobile-checkin-success.png)

### Ảnh 35 - Postman Collection

![Postman Collection](screenshots/35-postman-collection.png)

Các ảnh Mobile được ghi nhận trong quá trình kiểm thử trên Expo. Ảnh mở camera hoặc giao diện xác thực không thay thế minh chứng quét QR thành công trên thiết bị thật.

---

# PHẦN 12. SẢN PHẨM NỘP VÀ BẢO VỆ

## 12.1. Liên kết sản phẩm

| Sản phẩm | Liên kết |
|---|---|
| GitHub | [FinalExam](https://github.com/dianh2456/FinalExam) |
| Website | [EVENTPASS X](https://eventpass-x.onrender.com) |
| REST API | [API](https://eventpass-x.onrender.com/api) |
| Health | [API Health](https://eventpass-x.onrender.com/api/health) |
| README | [README.md](README.md) |
| Postman | [Collection](postman/EventPassX.postman_collection.json) |
| Expo | [Expo Project](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x) |
| Android Build | [EAS Build](https://expo.dev/accounts/duyanhdepzai/projects/eventpass-x/builds/9f65909b-0267-49c2-9d00-9a35015903ae) |
| APK | [Google Drive](https://drive.google.com/file/d/1slFQF_zuxJ6Mto5JjaGV0HEMz1BpUfIl/view) |
| Video Demo | Bổ sung sau khi quay |

## 12.2. Trình tự bảo vệ trực tiếp

1. Giới thiệu sinh viên và chủ đề.
2. Trình bày bài toán thực tế.
3. Giới thiệu kiến trúc hệ thống.
4. Giải thích các collection MongoDB.
5. Đăng nhập Website bằng Admin.
6. Trình diễn Dashboard.
7. Thêm và cập nhật sự kiện.
8. Trình diễn quản lý hạng vé.
9. Đăng nhập ứng dụng Mobile.
10. Xem danh sách và chi tiết sự kiện.
11. Đăng ký nhận vé.
12. Hiển thị mã QR.
13. Xác thực vé.
14. Kiểm tra dữ liệu trên Website.
15. Trình diễn Postman.
16. Giới thiệu MongoDB Atlas và Render.
17. Giới thiệu APK.
18. Giải thích mã nguồn.
19. Thực hiện chỉnh sửa theo yêu cầu giảng viên.

## 12.3. Nội dung cần giải thích khi bảo vệ

- Mô hình MVC.
- Vai trò của Route và Controller.
- Cách Mongoose kết nối MongoDB.
- Cách băm mật khẩu.
- Cách JWT xác thực người dùng.
- Cách phân quyền ADMIN, STAFF và CUSTOMER.
- Cách tạo mã vé.
- Cách kiểm tra sức chứa.
- Cách ngăn sử dụng lại vé.
- Cách Website và Mobile dùng chung API.
- Cách React Native cập nhật state.
- Cách camera nhận mã QR.
- Cách triển khai Render.
- Cách build APK bằng EAS.

---

# PHẦN 13. ĐỐI CHIẾU TIÊU CHÍ ĐÁNH GIÁ

## 13.1. Học phần NodeJS

| Tiêu chí | Điểm tối đa | Minh chứng |
|---|---:|---|
| Kiến trúc MVC | 1.5 | Models, Views, Controllers, Routes |
| MongoDB và nghiệp vụ | 2.0 | Events, Tickets, Logs |
| REST API | 2.5 | 17 endpoint |
| Website | 1.5 | Các khu vực chức năng quản trị |
| Bảo mật và kiểm thử | 1.5 | JWT, bcryptjs, Postman |
| Triển khai và tài liệu | 1.0 | Render, GitHub, README, DOC |
| Tổng | 10.0 | |

## 13.2. Học phần React Native

| Tiêu chí | Điểm tối đa | Minh chứng |
|---|---:|---|
| Giao diện Mobile | 2.0 | Các màn hình chức năng |
| Component, Props, State, Hooks | 2.0 | Mã nguồn App.js |
| Điều hướng | 1.0 | Luồng màn hình |
| Tích hợp REST API | 2.5 | Login, sự kiện, vé |
| Tính năng thiết bị | 1.5 | Camera và QR |
| Kiểm thử, APK, tài liệu | 1.0 | Expo EAS, APK |
| Tổng | 10.0 | |

Đây là thang điểm tham chiếu của tài liệu hướng dẫn, không phải điểm tự chấm hoặc điểm đã được giảng viên xác nhận.

## 13.3. Checklist nghiệm thu

- [x] Xây dựng Backend MVC.
- [x] Sử dụng MongoDB.
- [x] Có tối thiểu 3 collection nghiệp vụ.
- [x] Có 17 REST API.
- [x] Có xác thực JWT.
- [x] Có phân quyền người dùng.
- [x] Có giao diện Website.
- [x] Có giao diện Mobile.
- [x] Có đăng ký nhận vé.
- [x] Có hiển thị mã QR.
- [x] Có giao diện kiểm tra QR.
- [x] Có MongoDB Atlas.
- [x] Có Website HTTPS.
- [x] Có Postman Collection.
- [x] Build APK thành công.
- [x] Có link tải APK.
- [x] Có Repository FinalExam.
- [x] Có README.md.
- [x] Có DOC.md.
- [ ] Kiểm tra đầy đủ 35 ảnh và tên file.
- [ ] Kiểm thử toàn bộ API lỗi.
- [ ] Kiểm thử đầy đủ đồng bộ dữ liệu hai chiều.
- [ ] Đối chiếu tiêu chí CRUD đầy đủ trên Mobile.
- [ ] Kiểm thử camera quét QR trên Android thật.
- [ ] Cài đặt và chạy APK trên Android thật.
- [ ] Kiểm tra bảo mật token và thông tin bí mật.
- [ ] Chuẩn bị tài khoản demo.
- [ ] Quay video demo.
- [ ] Bảo vệ trực tiếp.

---

# PHẦN 14. KẾT QUẢ VÀ HẠN CHẾ

## 14.1. Kết quả đạt được

Dự án đã xây dựng hệ thống quản lý sự kiện và vé điện tử trên Website và Mobile.

Các kết quả chính:

- Backend NodeJS và ExpressJS.
- Tổ chức mã nguồn theo MVC.
- Cơ sở dữ liệu MongoDB Atlas.
- 17 REST API.
- Xác thực và phân quyền.
- Quản lý sự kiện và hạng vé.
- Đăng ký nhận vé điện tử.
- Hiển thị QR.
- Xác thực vé qua API.
- Thống kê Dashboard.
- Triển khai Website trên Render.
- Kiểm thử Mobile trên Expo.
- Build APK Android.
- Postman Collection.
- Quản lý mã nguồn trên GitHub.

## 14.2. Hạn chế

- Chưa tích hợp thanh toán thật.
- Chưa triển khai đầy đủ thông báo và danh sách chờ.
- Chưa kiểm thử đầy đủ trên nhiều thiết bị Android.
- Chưa xác nhận APK chạy trên thiết bị Android thật.
- Chưa kiểm thử đầy đủ quét QR bằng camera thật.
- Chưa có chức năng sửa vé độc lập trên Mobile.
- Cần hoàn thiện kiểm thử lỗi và phân quyền.
- Cần cải thiện tính nhất quán của thao tác nhiều collection.
- Cần kiểm tra phương thức lưu token trên Mobile.
- Render Free có thể khởi động chậm.
- Một số thành phần Mobile còn tập trung trong App.js.

## 14.3. Hướng phát triển

- Tích hợp thanh toán trực tuyến.
- Bổ sung thông báo sự kiện.
- Hoàn thiện danh sách chờ.
- Phát triển sơ đồ ghế.
- Bổ sung báo cáo nâng cao.
- Tách module Mobile rõ ràng hơn.
- Tăng cường bảo mật.
- Sử dụng transaction cho nghiệp vụ liên quan nhiều collection.
- Kiểm thử trên nhiều thiết bị.
- Cải thiện hiệu năng hệ thống.

---

# PHẦN 15. TÀI LIỆU THAM KHẢO

- Tài liệu yêu cầu dự án kết thúc môn của giảng viên.
- Hướng dẫn chung dự án KTM.
- Hướng dẫn chi tiết tham khảo - Pet Adoption.
- NodeJS Documentation: https://nodejs.org/docs/
- Express Documentation: https://expressjs.com/
- MongoDB Documentation: https://www.mongodb.com/docs/
- Mongoose Documentation: https://mongoosejs.com/docs/
- React Native Documentation: https://reactnative.dev/docs/getting-started
- Expo Documentation: https://docs.expo.dev/
- Postman Documentation: https://learning.postman.com/
- Render Documentation: https://render.com/docs

---

# KẾT LUẬN

EVENTPASS X - LUXE REBEL là dự án kết thúc môn kết hợp kiến thức lập trình Backend NodeJS và lập trình ứng dụng di động React Native.

Thông qua dự án, sinh viên thực hành phân tích bài toán, thiết kế cơ sở dữ liệu, xây dựng REST API, xác thực người dùng, phân quyền, thiết kế giao diện, kiểm thử và triển khai hệ thống.

Website và Mobile sử dụng chung Backend và MongoDB Atlas, tạo nền tảng cho việc quản lý sự kiện và vé điện tử tập trung.

Dự án mang tính mô phỏng phục vụ học tập, không phát sinh giao dịch thanh toán thật.

Sinh viên chịu trách nhiệm đọc, hiểu, kiểm thử và giải thích mã nguồn khi bảo vệ trực tiếp.

---

# SINH VIÊN THỰC HIỆN

**NGUYỄN LÊ DUY ANH**

**CD-CNTT18A03**

**CHỦ ĐỀ 33 - EVENT TICKET**

# EVENTPASS X — LUXE REBEL

> THE ART OF BEING DIFFERENT.

> BREAK THE RULES. BE YOUR OWN ICON.

> NO LABEL. NO LIMIT. NO RULES.

---

© 2026 EVENTPASS X - Dự án phục vụ mục đích học tập.   
