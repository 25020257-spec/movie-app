Movie-App

Ứng dụng web khám phá phim, xây dựng bằng React. Dự án học tập và portfolio, lấy dữ liệu phim từ TMDB API.

Demo: ( link Vercel sau khi deploy)

Ảnh chụp màn hình
![Trang chủ](screenshots/home.png)
![Trang chi tiết](screenshots/Detail.png)


-Tính năng hiện có
-Trang chủ hiển thị danh sách phim phổ biến dạng lưới: poster, tên phim, ngày phát hành, điểm đánh giá
-Trang chi tiết phim (/movie/:id): ảnh nền, poster, nội dung, thể loại, thời lượng, điểm
-Điều hướng bằng React Router, có trang 404 và thanh header dùng chung
-Xử lý đủ các trạng thái: đang tải, lỗi, không có dữ liệu
-Giao diện responsive, tự đổi sáng/tối theo cài đặt hệ thống
-Custom hook useFetch dùng chung cho các lần gọi API
-Tìm kiếm phim có debounce, từ khóa lưu trên URL (`/?q=batman`) nên F5 hoặc gửi link vẫn giữ kết quả
-Nút "Quay lại" ở trang chi tiết đưa về đúng kết quả tìm kiếm trước đó
Công nghệ
-React, Vite
-React Router
-CSS thuần
-TMDB API
Cấu trúc thư mục
src/
├── components/   # Header, MovieCard, MovieList...
├── pages/        # HomePage, MovieDetailPage, NotFoundPage
├── hooks/        # useFetch, useDebounce
├── App.jsx       # khai báo route
└── main.jsx
Cách chạy
-Cài thư viện:
-npm install
-Đăng ký API key miễn phí tại themoviedb.org (Settings, mục API), rồi tạo file .env ở thư mục gốc:
-VITE_TMDB_KEY=your_api_key_here
-Chạy ở chế độ phát triển:
-npm run dev

File .env đã nằm trong .gitignore, không đưa key lên GitHub.

Kế hoạch
[X ] Tìm kiếm phim (có debounce)
[ ] Phân trang hoặc nút "Tải thêm"
[ ] Danh sách phim yêu thích (lưu bằng localStorage)
[ ] Lọc theo thể loại
[ ] Hủy request cũ khi gọi API liên tiếp
[ ] Deploy lên Vercel
Những gì mình học được
-Tách logic gọi API thành custom hook, dùng lại ở nhiều trang
-Dùng useEffect với dependency để gọi lại API khi đường dẫn đổi
-Định tuyến với React Router: route động /movie/:id, trang 404, Link và NavLink
-Quản lý biến môi trường với Vite (import.meta.env)
-Xử lý các trạng thái giao diện: loading, lỗi, rỗng
-Ghi nguồn
-Lưu trạng thái tìm kiếm trên URL bằng `useSearchParams`, khác với `useState`
- Truyền thông tin giữa các trang bằng `state` của `Link` và đọc lại bằng `useLocation`
- Dùng `replace: true` để gõ tìm kiếm không làm đầy lịch sử trình duyệt

This product uses the TMDB API but is not endorsed or certified by TMDB.