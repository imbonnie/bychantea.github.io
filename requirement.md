Yêu cầu công việc: Tạo website đặt trà sữa và gửi đơn hàng về trang quản trị để quản trị viên theo dõi đơn hàng, quản lý sản phẩm.

Yêu cầu structure:

- Website đặt hàng cho end user
  - Trang sản phẩm: /san-pham
    - Hiển thị danh sách sản phẩm bao gồm:
      - Hình ảnh,
      - Tên sản phẩm,
      - Chọn size,
      - Giá (Giá sẽ phụ thuộc size),
      - Input số lượng và button tăng/giảm.
      - Button Thêm vào giỏ hàng.
  - Trang đặt hàng:
    - Hiển thị danh sách sản phẩm đã thêm vào giỏ hàng và cho phép chỉnh sửa size, số lượng
    - Nhập địa thông tin giao hàng (Bắt buộc phải nhập):
      - Tên người nhận
      - Số điện thoại
      - Địa chỉ
    - Footer:
      - Tổng tiền
      - Button đặt hàng: Call API gửi thông tin đơn hàng.
- Trang quản trị dành cho quản trị viên
  - Route bắt đầu với /admin
  - Yêu cầu login mới được truy cập vào trang quản trị.
  - Các trang quản trị:
    - Đăng nhập
    - Sản phẩm
      - CRUD sản phẩm
    - Danh sách đơn hàng: Cho phép xem chi tiết
      - Chi tiết đơn hàng
        - Danh sách sản phẩm đã đặt
        - Thông tin người đặt
        - Cập nhật trạng thái
    - Danh sách user: Account để login vào trang quản trị
      - CRUD user

Yêu cầu UI/UX:

- Responsive cho các loại thiết bị.
- Lấy màu xanh lá cây của logo starbuck làm chủ đạo.
- Ưu tiên sử dụng component của ant design
- Sử dụng tailwindcss

Yêu cầu công nghệ:

- Website cần server site để SEO.
- Serverless + lưu data vào database
