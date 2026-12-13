# Chức năng và mức hoàn thiện

## Hoạt động

- Rubik thật 26 cubie, 54 sticker màu chuẩn và cặp đối diện đúng.
- Đủ 18 outer moves, slice M/E/S, wide Rw/Lw/Uw/Dw/Fw/Bw và x/y/z, parser nghiêm ngặt.
- Bàn phím, nút, nhập chuỗi, kéo sticker, OrbitControls, zoom, đặt lại camera, fullscreen theo khả năng trình duyệt.
- Two-Phase trong Worker từ trạng thái bất kỳ hợp lệ; xác minh trước hiển thị; loại kết quả cũ.
- Xem trước, bước tiếp, bước trước/Undo, Redo, auto/pause/resume, tốc độ, mũi tên/highlight độc lập.
- Nhập màu thực qua net và 3D, đồng bộ draft, khóa tâm, lỗi cụ thể về count/cubie/twist/flip/parity.
- Lưu cục bộ, tiếp tục sau reload, theme, favorites, records, đồng hồ.
- Thư viện 10 công thức có thực hành, animation, sao chép, yêu thích; bảy mục tiêu LBL có nhận diện trạng thái.

## Chưa hoàn thiện theo brief

- Bộ giải LBL tự sinh chuỗi giữ từng giai đoạn: chưa có. UI nói rõ gợi ý là Two-Phase.
- Nhận diện đầy đủ case CFOP, toàn bộ 57 OLL / 21 PLL / F2L: chưa có. Thư viện chỉ công bố tập chọn lọc.
- Trình sinh bài tập cho từng tầng và mọi case, tiến độ học lưu chi tiết, thống kê số gợi ý theo phiên: chưa hoàn thiện.
- Mobile bottom sheet kéo, màu thân tùy chỉnh, nhiều kiểu finish vật liệu, certification 60 FPS: chưa có.

Các phần chưa hoàn thiện cần một vòng phát triển và xác minh thuật toán bổ sung; không đánh đồng nội dung học với solver LBL thực sự.
