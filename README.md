# Trà Sữa Store - Website Đặt Trà Sữa

Website đặt trà sữa trực tuyến với trang quản trị hoàn chỉnh, được xây dựng bằng Next.js, Ant Design và Tailwind CSS.

## Tính năng

### Website cho khách hàng

- 🏠 **Trang chủ**: Giới thiệu về cửa hàng
- 🧋 **Trang sản phẩm** (`/san-pham`):
  - Hiển thị danh sách sản phẩm với hình ảnh
  - Chọn kích thước (S, M, L)
  - Giá theo kích thước
  - Tăng/giảm số lượng
  - Thêm vào giỏ hàng
- 🛒 **Giỏ hàng** (`/gio-hang`):
  - Xem danh sách sản phẩm đã chọn
  - Chỉnh sửa số lượng, kích thước
  - Nhập thông tin giao hàng (tên, SĐT, địa chỉ)
  - Đặt hàng

### Trang quản trị (Admin)

- 🔐 **Đăng nhập** (`/admin`): Xác thực quản trị viên
- 📦 **Quản lý sản phẩm** (`/admin/products`): CRUD sản phẩm
- 📋 **Quản lý đơn hàng** (`/admin/orders`):
  - Xem danh sách đơn hàng
  - Chi tiết đơn hàng
  - Cập nhật trạng thái
- 👥 **Quản lý người dùng** (`/admin/users`): CRUD tài khoản admin

## Công nghệ sử dụng

- **Frontend**: Next.js 14, React, TypeScript
- **UI/UX**: Ant Design, Tailwind CSS
- **Database**: SQLite với Prisma ORM
- **Authentication**: JWT
- **State Management**: Zustand
- **Styling**: Tailwind CSS với theme màu xanh Starbucks

## Cài đặt và chạy dự án

### 1. Cài đặt dependencies

```bash
npm install
```

### 2. Khởi tạo database

```bash
# Tạo database và chạy migrations
npx prisma migrate dev --name init

# Tạo dữ liệu mẫu
npx prisma db seed
```

### 3. Chạy dự án

```bash
npm run dev
```

Website sẽ chạy tại: http://localhost:3000

## Tài khoản admin mặc định

- **Username**: admin
- **Password**: admin123

## Cấu trúc thư mục

```
src/
├── app/                    # Next.js App Router
│   ├── admin/             # Trang quản trị
│   │   ├── products/      # Quản lý sản phẩm
│   │   ├── orders/        # Quản lý đơn hàng
│   │   └── users/         # Quản lý người dùng
│   ├── api/               # API Routes
│   │   ├── auth/          # Authentication
│   │   ├── products/      # Product APIs
│   │   ├── orders/        # Order APIs
│   │   └── users/         # User APIs
│   ├── san-pham/          # Trang sản phẩm
│   └── gio-hang/          # Trang giỏ hàng
├── store/                 # State management (Zustand)
└── prisma/                # Database schema & migrations
```

## API Endpoints

### Authentication

- `POST /api/auth/login` - Đăng nhập admin

### Products

- `GET /api/products` - Lấy danh sách sản phẩm
- `POST /api/products` - Tạo sản phẩm mới
- `PUT /api/products/[id]` - Cập nhật sản phẩm
- `DELETE /api/products/[id]` - Xóa sản phẩm

### Orders

- `GET /api/orders` - Lấy danh sách đơn hàng
- `POST /api/orders` - Tạo đơn hàng mới
- `PATCH /api/orders/[id]` - Cập nhật trạng thái đơn hàng

### Users

- `GET /api/users` - Lấy danh sách người dùng
- `POST /api/users` - Tạo người dùng mới
- `PUT /api/users/[id]` - Cập nhật người dùng
- `DELETE /api/users/[id]` - Xóa người dùng

## Trạng thái đơn hàng

- **pending**: Chờ xác nhận
- **confirmed**: Đã xác nhận
- **delivering**: Đang giao hàng
- **completed**: Hoàn thành
- **cancelled**: Đã hủy

## Responsive Design

Website được thiết kế responsive, tương thích với:

- 📱 Mobile devices
- 📱 Tablet
- 💻 Desktop

## Theme màu sắc

Sử dụng màu xanh lá cây Starbucks làm chủ đạo:

- Primary: `#00704a` (Starbucks Green)
- Các tông màu xanh từ nhạt đến đậm

## Deployment

### Vercel (Khuyến nghị)

```bash
npm run build
# Deploy to Vercel
```

### Docker

```bash
# Build image
docker build -t milktea-store .

# Run container
docker run -p 3000:3000 milktea-store
```

## Bảo mật

- JWT Authentication cho admin
- Password hashing với bcrypt
- Input validation
- CORS protection
- Environment variables cho sensitive data

## Phát triển thêm

### Tính năng có thể thêm:

- 💳 Tích hợp thanh toán online
- 📧 Email notification
- 📊 Dashboard analytics
- 🔔 Real-time notifications
- 📱 Mobile app
- 🗺️ Google Maps integration
- ⭐ Review & rating system

### Cải thiện kỹ thuật:

- Redis caching
- PostgreSQL cho production
- Image upload & optimization
- Rate limiting
- Logging system
- Testing (Jest, Cypress)

## Hỗ trợ

Nếu gặp vấn đề, vui lòng tạo issue hoặc liên hệ qua email.

## License

MIT License
