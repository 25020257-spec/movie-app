Movie-App

Ứng dụng web khám phá phim, xây dựng bằng React. Dự án học tập và portfolio, lấy dữ liệu phim từ TMDB API.

Demo: ( link Vercel sau khi deploy)

## Ảnh chụp màn hình

### Trang chủ
![Trang chủ](screenshots/home.png)

### Phân trang
![Phân trang](screenshots/pagination.png)

### Chi tiết phim
![Chi tiết phim](screenshots/Detail.png)

### Phim yêu thích
![Phim yêu thích](screenshots/favorites.png)

### Lọc thể loại
![Lọc thể loại](screenshots/genres.png)

### Ảnh khung
![Ảnh khung](screenshots/skeleton.png)

## Tính năng hiện có

- Trang chủ hiển thị danh sách phim phổ biến dạng lưới: poster, tên phim, ngày phát hành, điểm đánh giá
- Trang chi tiết phim (`/movie/:id`): ảnh nền, poster, nội dung, thể loại, thời lượng, điểm
- Điều hướng bằng React Router, có trang 404 và thanh header dùng chung
- Xử lý đủ các trạng thái: đang tải, lỗi, không có dữ liệu
- Giao diện responsive, tự đổi sáng/tối theo cài đặt hệ thống
- Custom hook `useFetch` dùng chung cho các lần gọi API
- Tìm kiếm phim có debounce, từ khóa lưu trên URL (`/?q=batman`) nên F5 hoặc gửi link vẫn giữ kết quả
- Nút "Quay lại" ở trang chi tiết đưa về đúng kết quả tìm kiếm trước đó
- Phân trang: nút "Trang trước / Trang sau", hiển thị "Trang X / Y"; số trang và từ khóa tìm kiếm được lưu trên URL (`/?q=batman&p=2`) nên F5, nút Back/Forward hoặc gửi link vẫn giữ đúng kết quả
- Đổi từ khóa tìm kiếm thì tự quay về trang 1
- Phim yêu thích: bấm biểu tượng ♥ trên card hoặc trang chi tiết để thêm/bỏ; danh sách lưu bằng `localStorage` nên tải lại trang vẫn còn
- Trang `/favorites` hiển thị các phim đã thích; mục "Yêu thích" trên header có số lượng
- Hủy request cũ khi gõ tìm kiếm liên tiếp (`AbortController`) để kết quả cũ không ghi đè kết quả mới
- Lọc theo thể loại: bấm vào thể loại hiện ra bảng danh sách thể loại ,click vào để chuyển vào trang đấy
- Trang khung: hiện khi đang load dữ liệu

## Công nghệ

- React, Vite
- React Router
- CSS thuần
- TMDB API

## Cấu trúc thư mục

```
src/
├── components/   # Header, MovieList, Pagination...
├── context/      # FavoritesContext (state phim yêu thích dùng chung)
├── pages/        # HomePage, MovieDetailPage, FavoritesPage, NotFoundPage
├── hooks/        # useFetch, useDebounce, useLocalStorage
├── App.jsx       # khai báo route
└── main.jsx
```

## Cách chạy

1. Cài thư viện:

   ```
   npm install
   ```

2. Đăng ký API key miễn phí tại themoviedb.org (Settings, mục API), rồi tạo file `.env` ở thư mục gốc:

   ```
   VITE_TMDB_KEY=your_api_key_here
   ```

3. Chạy ở chế độ phát triển:

   ```
   npm run dev
   ```

File .env đã nằm trong .gitignore, không đưa key lên GitHub.

### Kế hoạch
- [X] Tìm kiếm phim (có debounce)
- [X] Phân trang hoặc nút "Tải thêm"
- [X] Danh sách phim yêu thích (lưu bằng localStorage)
- [X] Lọc theo thể loại
- [X] Hủy request cũ khi gọi API liên tiếp
- [ ] Deploy lên Vercel
### Những gì mình học được
- Tách logic gọi API thành custom hook, dùng lại ở nhiều trang
- Dùng useEffect với dependency để gọi lại API khi đường dẫn đổi
- Định tuyến với React Router: route động /movie/:id, trang 404, Link và NavLink
- Quản lý biến môi trường với Vite (import.meta.env)
- Xử lý các trạng thái giao diện: loading, lỗi, rỗng
- Ghi nguồn
- Lưu trạng thái tìm kiếm trên URL bằng `useSearchParams`, khác với `useState`
- Truyền thông tin giữa các trang bằng `state` của `Link` và đọc lại bằng `useLocation`
- Dùng `replace: true` để gõ tìm kiếm không làm đầy lịch sử trình duyệt
- Lưu trạng thái tìm kiếm và số trang trên URL bằng `useSearchParams` thay vì `useState`, để nút Back/Forward và F5 hoạt động đúng
- Dùng một nguồn dữ liệu duy nhất (URL) cho `q` và `p`, tránh để hai state lệch nhau
- Chia sẻ state giữa nhiều component bằng Context API (`createContext`, Provider, `useContext`)
- Lưu dữ liệu bền vững bằng `localStorage` qua custom hook `useLocalStorage`
- Xử lý sự kiện nổi bọt: nút ♥ nằm trong `Link` nên dùng `preventDefault` và `stopPropagation`
- Hủy request đang chạy bằng `AbortController` trong cleanup của `useEffect`
## Các trang

| Đường dẫn | Nội dung |
|---|---|
| `/` | Danh sách phim, tìm kiếm, phân trang (`?q=...&p=...`) |
| `/movie/:id` | Chi tiết một phim |
| `/favorites` | Danh sách phim yêu thích |
| `*` | Trang 404 |

This product uses the TMDB API but is not endorsed or certified by TMDB.