# TH03 — ỨNG DỤNG QUẢN LÝ CÔNG VIỆC BẰNG SQLITE

## 1. Giới thiệu

**Tên ứng dụng:** th03-task-sqlite

Ứng dụng được xây dựng bằng React Native và Expo, sử dụng SQLite để lưu trữ dữ liệu trực tiếp trên thiết bị. Người dùng có thể thêm, xem, chỉnh sửa, xóa, tìm kiếm và đánh dấu trạng thái hoàn thành của công việc.

Dữ liệu được lưu trữ cục bộ bằng `expo-sqlite`, không yêu cầu kết nối Internet.

## 2. Chức năng

| Chức năng | Mô tả | Trạng thái |
|---|---|---|
| Hiển thị công việc | Đọc và hiển thị danh sách từ SQLite | Đã triển khai |
| Thêm công việc | Nhập tên và lưu công việc mới | Đã triển khai |
| Chỉnh sửa | Thay đổi nội dung công việc | Đã triển khai |
| Xóa công việc | Xác nhận trước khi xóa | Đã triển khai |
| Tìm kiếm | Tìm công việc theo tên | Đã triển khai |
| Đánh dấu hoàn thành | Thay đổi trạng thái công việc | Đã triển khai |
| Kiểm tra dữ liệu | Không cho phép tiêu đề rỗng hoặc chỉ chứa khoảng trắng | Đã triển khai |
| Lưu dữ liệu | Lưu dữ liệu cục bộ bằng SQLite | Đã triển khai, đã kiểm thử trên thiết bị |

## 3. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- `expo-sqlite`
- `FlatList`
- `TextInput`
- `Alert`
- SQLite Database

## 4. Cơ sở dữ liệu SQLite

Ứng dụng sử dụng bảng `tasks` để lưu trữ thông tin công việc.

| Tên trường | Kiểu dữ liệu | Ý nghĩa |
|---|---|---|
| `id` | INTEGER | Khóa chính, tự tăng |
| `title` | TEXT | Tên công việc |
| `completed` | INTEGER | Trạng thái hoàn thành (0 hoặc 1) |
| `created_at` | TEXT | Thời gian tạo công việc |

Các thao tác dữ liệu được thực hiện bằng câu lệnh SQL:

- `CREATE TABLE`: Tạo bảng dữ liệu.
- `SELECT`: Đọc danh sách công việc.
- `INSERT`: Thêm công việc.
- `UPDATE`: Chỉnh sửa nội dung và trạng thái.
- `DELETE`: Xóa công việc.

Các câu lệnh có dữ liệu đầu vào sử dụng tham số SQL (`?`) để tránh ghép trực tiếp dữ liệu người dùng vào câu lệnh.

## 5. Cài đặt và chạy chương trình

### Bước 1: Mở thư mục dự án

```bash
cd th03-task-sqlite
```

### Bước 2: Cài đặt thư viện

```bash
npm install
```

Cài đặt SQLite:

```bash
npx expo install expo-sqlite
```

### Bước 3: Khởi chạy ứng dụng

```bash
npx expo start
```

Hoặc chạy bằng tunnel:

```bash
npx expo start --tunnel
```

### Bước 4: Mở ứng dụng

- Sử dụng Expo Go trên điện thoại Android hoặc iOS.
- Quét mã QR được hiển thị trong Terminal.
- Chờ ứng dụng tải và hiển thị giao diện.

## 6. Hình ảnh giao diện và kiểm thử

### 6.1. Giao diện chính

<img src="images/01-giao-dien-chinh.jpg" width="300">

### 6.2. Thêm công việc

Người dùng nhập tên công việc và nhấn nút Thêm để lưu vào SQLite.

<img src="images/02-them-cong-viec.jpg" width="300">

### 6.3. Chỉnh sửa công việc

Người dùng chọn chức năng Sửa, thay đổi nội dung và lưu lại.

<img src="images/03-sua-cong-viec.jpg" width="300">

### 6.4. Đánh dấu hoàn thành

Người dùng có thể đánh dấu công việc đã hoàn thành. Giao diện thể hiện trạng thái tương ứng.

<img src="images/04-hoan-thanh-cong-viec.jpg" width="300">

### 6.5. Xác nhận xóa công việc

Ứng dụng hiển thị hộp thoại xác nhận trước khi xóa dữ liệu.

<img src="images/05-xac-nhan-xoa-cong-viec.jpg" width="300">

### 6.6. Xóa công việc thành công

Sau khi xác nhận, công việc được xóa khỏi cơ sở dữ liệu và danh sách được cập nhật.

<img src="images/images/xoa-thanh-cong.jpg" width="300">

### 6.7. Tìm kiếm công việc

Người dùng nhập từ khóa để tìm kiếm công việc theo tên.

<img src="images/images/06-tim-kiem.jpg" width="300">

### 6.8. Kiểm tra dữ liệu đầu vào

Ứng dụng kiểm tra dữ liệu nhập, không cho phép thêm công việc có tiêu đề trống hoặc chỉ chứa khoảng trắng.

<img src="images/07-kiem-tra-du-lieu.jpg" width="300">

### 6.9. Kiểm tra lưu dữ liệu SQLite

Đóng hoàn toàn ứng dụng trên điện thoại, sau đó mở lại để kiểm tra các công việc đã lưu có còn tồn tại hay không.

 <img src="images08-luu-du-lieu-sqlite.jpg" width="300">

## 8. Kết quả tự kiểm thử

| STT | Nội dung kiểm thử | Kết quả |
|---|---|---|
| 1 | Khởi tạo cơ sở dữ liệu và bảng `tasks` | Đã triển khai |
| 2 | Thêm công việc mới | Đã triển khai |
| 3 | Hiển thị danh sách công việc | Đã triển khai |
| 4 | Chỉnh sửa công việc | Đã triển khai |
| 5 | Xóa công việc và xác nhận xóa | Đã triển khai |
| 6 | Tìm kiếm theo tên công việc | Đã triển khai |
| 7 | Đánh dấu công việc hoàn thành | Đã triển khai |
| 8 | Nhập tiêu đề trống hoặc khoảng trắng | Đã triển khai |
| 9 | Đóng và mở lại ứng dụng để kiểm tra dữ liệu | Đã xác nhận kết quả thực tế |

## 9. Ghi chú quá trình học với PLAI

Trong quá trình thực hiện bài TH03, em đã sử dụng PLAI để tìm hiểu cách tổ chức cơ sở dữ liệu SQLite trong ứng dụng React Native.

Một số nội dung em đã tìm hiểu:

- Cách sử dụng `expo-sqlite` để tạo và mở cơ sở dữ liệu.
- Cách viết các hàm riêng để thực hiện thêm, đọc, sửa và xóa dữ liệu.
- Cách sử dụng tham số SQL (`?`) khi truyền dữ liệu.
- Cách tải lại danh sách từ SQLite sau mỗi thao tác.
- Cách kiểm tra dữ liệu có được lưu sau khi đóng và mở lại ứng dụng hay không.

Sau khi nhận được gợi ý, em chỉnh sửa mã nguồn, chạy ứng dụng bằng Expo Go và thực hiện kiểm thử các chức năng.
