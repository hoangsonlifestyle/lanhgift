# Phim giấy Mùi Lành: mã nguồn

Trang chủ lanhgift.com chạy hành trình Mùi Lành bằng WebGL2 ("phim giấy"), dựng lại từ đúng bộ minh hoạ 2D của trang.

- `trang-goc-2d.html`: trang chủ 2D trước khi có phim giấy (cũng là bản dự phòng đang nằm sẵn trong trang).
- `build.py`: ghép phim giấy vào trang gốc, chỉ chèn thêm, không đổi chữ, giá, SEO. Kết quả là `index.html` và thư mục `phim/`.
- `engine/`: máy vẽ và kịch bản từng cảnh (nối theo thứ tự tên file).
- `tools/`: mặt trống đồng Ngọc Lũ 16 vành vẽ bằng vector (`trong.py`), dựng hình giấy thành ảnh (`canh0.py` đến `canh7.py`, `lachuoi.py`), đóng gói (`dung.py`), chụp và thử (`chup.py`, `duoi.py`, `thu1.py`, `thu2.py`, `sosanh.py`), so độ sáng, độ gắt với bản cũ (`doisanh.py`), đo tương phản chữ (`doctuong.py`).
- `art/frames.json`: vị trí từng mảnh trong ảnh đã đóng gói.

Tắt phim giấy khi cần: xoá đoạn script cuối trang có chữ "phim giấy", trang tự về bản 2D.
Thư mục này không được đưa lên máy chủ (xem `.vercelignore`).
