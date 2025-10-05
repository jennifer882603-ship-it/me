# Fake Bill Web

Ứng dụng quản lý hóa đơn giả bằng React + TypeScript.

## Tính năng

- Thêm, sửa, xóa hóa đơn
- Tìm kiếm hóa đơn theo tên
- Lưu dữ liệu hóa đơn vào trình duyệt (localStorage)
- Xuất danh sách hóa đơn ra file Excel (.xlsx)
- Thông báo thành công/thất bại khi thao tác

## Cài đặt

1. Clone dự án về máy:
   ```
   git clone <đường dẫn repo>
   cd fake-bill-web
   ```

2. Cài đặt các package:
   ```
   npm install
   ```

## Chạy ứng dụng

```
npm start
```
Mở trình duyệt và truy cập [http://localhost:3000](http://localhost:3000)

## Xuất hóa đơn ra Excel

- Nhấn nút **"Xuất hóa đơn ra Excel"** để tải file `hoa_don.xlsx` về máy.

## Kiểm thử

Chạy unit test:
```
npm test
```

## Công nghệ sử dụng

- React
- TypeScript
- xlsx, file-saver (xuất Excel)
- React Testing Library (unit test)

## Thư mục chính

- `src/` : Mã nguồn ứng dụng
- `public/` : File tĩnh

## Đóng góp

Mọi ý kiến đóng góp vui lòng gửi issue hoặc pull request!

---

**Tác giả:**  
Fake Bill Team
