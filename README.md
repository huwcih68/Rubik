# CubeLab

Không gian Rubik 3D chạy cục bộ, React + TypeScript + Three.js.

## Chạy ứng dụng

Yêu cầu Node.js 22.12+ và npm. Trong thư mục dự án:

```sh
npm install
npm run dev
```

Mở http://127.0.0.1:5173. Sau khi cài dependencies, ứng dụng không gọi API, CDN hay tài nguyên font ngoài mạng. Cần giữ máy chủ localhost chạy; chưa có service worker để mở website khi máy chủ tắt.

```sh
npm test
npm run build
npm run test:e2e
```

Kiểm thử E2E dùng Google Chrome đã cài trên máy. Ảnh kiểm tra nằm trong `tests/screenshots`.

## Sử dụng

- Kéo sticker để xoay tầng; kéo vùng nền để xoay camera; cuộn để zoom.
- R L U D F B xoay mặt; Shift xoay ngược; Alt xoay 180°.
- S xáo trộn, H ẩn/hiện gợi ý, Space tự động giải/tạm dừng, mũi tên phải thực hiện bước tiếp theo, mũi tên trái undo. Ctrl Z/Y undo/redo.
- Nhập các chuỗi như `R U R' U'`, `M E S`, `x y z`, `Rw Uw Fw` qua ô nhập công thức.
- Bộ giải tự tính lại sau khi hàng đợi ổn định. Lần đầu cần vài giây để tạo bảng Two-Phase trong Worker. Công thức chỉ hiện sau khi được xác minh.
- Xem trước quay tầng đi rồi quay về, không commit trạng thái.
- Nhập Rubik thật bằng sơ đồ sáu mặt hoặc nhấn sticker 3D. Tâm khóa theo quy ước: U trắng, R đỏ, F xanh lá, D vàng, L cam, B xanh dương.
- Dữ liệu lưu trong LocalStorage của đúng địa chỉ đang dùng. localhost và 127.0.0.1 có vùng lưu riêng.

## Phạm vi đã triển khai và giới hạn

Đã có engine đủ notation, solver trạng thái bất kỳ, kiểm tra tính khả giải, 26 cubie thật, animation, hàng đợi, camera, Undo/Redo, nhập màu 2D–3D, giao diện tối/sáng, lưu trạng thái, đồng hồ và lịch sử hoàn thành.

Learn Mode có nhận diện bảy giai đoạn theo trạng thái và hướng dẫn/bài tập, **chưa có bộ giải LBL tự động riêng**. Gợi ý trực tiếp vẫn là Two-Phase và được ghi rõ trong UI. Thư viện hiện có 10 công thức chọn lọc, **chưa đủ 57 OLL, 21 PLL, toàn bộ F2L**, chưa có nhận diện CFOP tự động. Luyện tập tạo trạng thái bằng nghịch đảo công thức (không dùng cách này làm thuật toán solver). Chưa có bottom sheet kéo trên mobile hoặc benchmark chứng nhận 60 FPS. Những mục này chưa đáp ứng toàn bộ brief.

Thống kê là thời gian thực từ lúc bắt đầu phiên xáo trộn/bài tập đến hoàn thành, gồm cả xáo trộn và trợ giúp. Không phải kết quả WCA. Tiến độ hiển thị tỷ lệ sticker khớp tâm, có thể giảm trong lúc giải; không phải ước lượng khoảng cách tối ưu tới trạng thái giải.

## Thư viện giải

`vendor/cubejs` chứa nguyên mã runtime cubejs 1.3.2 (MIT), gồm cube.js, solve.js, index.js và LICENSE. Manifest tối thiểu loại bỏ dependency `npm` không được runtime dùng, tránh kéo cả trình quản lý gói cũ vào dự án. Không thay đổi thuật toán gốc.
