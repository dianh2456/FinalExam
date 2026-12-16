# EVENTPASS X — LUXE REBEL
## 1. Bài toán
Quản lý sự kiện, sức chứa và vé điện tử, giảm thao tác thủ công. Khách hàng khám phá và đăng ký; nhân viên xác thực vé; quản trị viên vận hành hệ thống. Dữ liệu và giá vé giả lập, không thanh toán thật.
## 2. Vai trò
Admin: CRUD sự kiện, danh sách khách, thống kê, check-in. Staff: quét QR. Customer: đăng ký, đăng nhập, tìm sự kiện, nhận/hủy vé, lịch cá nhân.
## 3. Luồng dữ liệu
Khách đăng nhập → chọn sự kiện → API kiểm tra sức chứa → tạo vé UUID → hiển thị QR → nhân viên quét → API đổi trạng thái valid sang used → cập nhật thống kê.
## 4. Website và Android
Website EJS quản trị; Android Expo khám phá, ví vé, lịch, camera. Cùng dùng API và MongoDB.
## 5. MongoDB
- users: name, email, password (hash), role.
- events: name, category, description, venue, date, capacity, sold, price, tier, status.
- tickets: event, user (tham chiếu), code, status, checkedAt.
- logs: ticket, staff, at.
Mỗi sự kiện có nhiều vé; mỗi người dùng có nhiều vé. Trạng thái vé valid/used/cancelled. Phiên bản hiện tại mỗi sự kiện có một hạng vé; mô hình nhiều hạng vé là phần mở rộng.
## 6. REST API
| Method | Path (sau /api) | Input | Output | Quyền |
|---|---|---|---|---|
| GET | /health | — | trạng thái server | Public |
| POST | /auth/register | name,email,password | message | Public |
| POST | /auth/login | email,password | token,name,role | Public |
| GET | /events | — | danh sách | Public |
| GET | /events/:id | id | sự kiện | Public |
| POST | /events | dữ liệu sự kiện | sự kiện | Admin |
| PUT | /events/:id | dữ liệu sửa | sự kiện | Admin |
| DELETE | /events/:id | id | sự kiện | Admin |
| POST | /events/:id/book | id | vé | Customer |
| GET | /tickets | JWT | vé cá nhân | Đăng nhập |
| PUT | /tickets/:id/cancel | id | message | Chủ vé |
| POST | /checkin | code | kết quả | Staff/Admin |
| GET | /stats | JWT | thống kê | Admin |
| GET | /guests | JWT | khách | Admin |
## 7. Giao diện
Đen #0A0A0A, trắng #F5F3EB, vàng #FFD42A, đỏ #E32636, champagne #BDA477. Cảm hứng streetwear và luxury, không dùng logo hãng. Android: đăng nhập → khám phá → chi tiết → ví vé/lịch/cá nhân; staff có màn hình scan. Web: đăng nhập → dashboard → form sự kiện → khách → check-in.
## 8. Kiến trúc
Website EJS + Android Expo → Express REST API → Mongoose → MongoDB Atlas. Routes → middleware → controllers → models; views cho web.
## 9. Kế hoạch
Phân tích → thiết kế → backend → seed → kiểm thử API → web → Android → tích hợp → Render → ảnh minh chứng → bảo vệ. Phần mở rộng: nhiều loại vé, waitlist, phân công staff, QR động, giao dịch MongoDB, biểu đồ, yêu thích.

## 10. Kiểm thử
Kiểm tra 14 API, đăng ký trùng, sai mật khẩu, phân quyền, hết vé, hủy vé, check-in lặp và đồng bộ web/mobile. Chưa có kết quả thực tế.
