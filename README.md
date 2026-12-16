# EVENTPASS X — LUXE REBEL
Dự án cuối môn NodeJS và React Native. Phiên bản nền tảng MVP, chưa triển khai trực tuyến hoặc kiểm thử tích hợp.
## Chạy backend
1. Mở thư mục dự án bằng VS Code. Tạo cluster miễn phí MongoDB Atlas, database user và cho phép IP kết nối. Lấy connection string Drivers.
2. Terminal: `cd backend` rồi `npm install`.
3. Sao chép `.env.example` thành `.env`, thay MONGO_URI bằng URI thật (database EventPassX), JWT_SECRET bằng chuỗi bí mật dài ngẫu nhiên, ADMIN_PASSWORD bằng mật khẩu riêng. Không đăng .env lên GitHub.
4. `npm run seed` tạo 12 sự kiện và tài khoản admin@eventpass.local, staff@eventpass.local với mật khẩu ADMIN_PASSWORD (seed không đổi mật khẩu tài khoản đã tồn tại).
5. `npm start`, mở http://localhost:3000. Đăng nhập admin.
## Android
1. Terminal mới từ thư mục gốc: `cd mobile`, `npm install`, `npx expo install --fix`.
2. Sửa `config.js`: IP LAN máy tính cùng Wi-Fi hoặc URL HTTPS Render, giữ /api cuối URL. Mở cổng 3000 nếu firewall chặn.
3. `npx expo start`. Dùng Expo Go tương thích SDK 54 hoặc development build. Nếu Expo Go không hỗ trợ SDK này, cần nâng SDK theo hướng dẫn Expo.
4. Đăng ký khách hàng, nhận vé; đăng nhập staff trên thiết bị khác để quét QR.
## Render
Đẩy mã nguồn lên GitHub (không có .env). Tạo Web Service, Root Directory backend, Build Command npm install, Start Command npm start. Thiết lập MONGO_URI, JWT_SECRET trong Environment. Seed từ máy tính kết nối cùng Atlas. Cấu hình URL Render trong mobile/config.js.
## Kiểm thử cần thực hiện
Đăng ký, đăng nhập sai, CRUD, quyền 401/403, hết vé, hủy vé, quét QR lần đầu và lần hai, dữ liệu dashboard. Chụp ảnh thực tế vào screenshots/.
## Giới hạn
Chưa có nhiều hạng vé trên cùng sự kiện, waitlist, QR động, sơ đồ ghế, phân công staff, biểu đồ, Redux hoặc navigation library. Check-in chưa giới hạn theo sự kiện/giờ. Cập nhật sức chứa và tạo vé chưa dùng transaction, cần hoàn thiện trước khi dùng thực tế. Chưa kiểm thử trên thiết bị thật. Không thanh toán thật.

## Cập nhật thư viện
Mongoose 9.13.4; Node.js >=20.19.0. Chạy npm audit sau npm install. Kiểm tra http://localhost:3000/api/health.
## Thông tin nộp bài
- Sinh viên: [Họ tên]
- MSSV: [MSSV]
- Lớp: [Lớp]
- GitHub: [URL]
- Render: [URL sau triển khai]
- Tài liệu: [DOC.md](DOC.md)
