# Kiểm chứng

- `npm test`: 12 nhóm unit/integration toán học pass, gồm 100 trạng thái `Cube.random()` không có lịch sử; kiểm tra lời giải trên engine độc lập, không chỉ `isSolved()` của thư viện solver.
- Kiểm tra R⁴, R R', R² R², mọi nước và nghịch đảo, slice/wide/whole-rotation, 6.000+ nước rồi nghịch đảo, phát hiện flip/twist/parity, bộ công thức thư viện và nhận diện giai đoạn.
- `npm run build`: pass. Vite có cảnh báo bundle lớn do Three.js/drei, chưa tách code sâu hơn. Không có lỗi TypeScript.
- Chrome Playwright: worker thật, bàn phím, preview không commit, Undo/Redo, persistence, camera không đổi state, auto solve, các màn hình và overflow mobile. Ảnh ở tests/screenshots.
- `npm install` sau khi dùng runtime cubejs cục bộ: 0 vulnerabilities.

## Design gate

Lần đầu `design-taste-frontend`: `GATE: FAIL 42 (round 1 of 3)`, 24 warnings. Report đầy đủ ở `.taste-skill/gate/consistency/report.json`. Chưa đạt chứng nhận gate.

Đã sửa sau lần đầu: nhãn field nhìn thấy, focus ring input, link logo có đích thật, màu chữ phụ sáng hơn, vùng chạm mobile cho modifier/camera, bỏ grid cứng gây khoảng trống trong hướng dẫn mobile.

Một số phát hiện không phù hợp loại ứng dụng: hero-fill/section-height/one-section đòi landing page toàn màn hình trong khi brief cần workspace nhiều vùng; shader-lint đọc cả JavaScript của drei như GLSL, đánh dấu `this`, `class`, `#include <common>`. Không sửa thư viện để đối phó checker. Các cảnh báo khác như button-styles/spacing/tap-size vẫn cần đánh giá tiếp; không công bố PASS cho thiết kế hay WCAG. Chưa chạy screen reader, benchmark GPU phổ thông hoặc kiểm chứng cảm ứng trên thiết bị vật lý.

Lần khởi tạo Two-Phase trong Worker cần vài giây, đặc biệt sau reload. Bài test chờ trạng thái sẵn sàng thay vì giả định dưới 5 giây. Two-Phase có thể dùng chuỗi nhiều nước cho trạng thái chỉ lệch một nước; không giả định tính tối ưu.

Lần gate cuối: `GATE: OPEN 12 (rounds used up)`. Lần chạy này gặp cache HMR Vite sau khi ghi file trên Windows (module default export cũ); đã khởi động lại Vite với --force. Không coi kết quả gate cuối là chứng nhận giao diện. Lần đầy đủ trước đó còn 32 FAIL, gồm nhiều quy tắc landing page không phù hợp và các mục cần đánh giá tiếp.

Sửa cấu hình dev sau khi chuyển runtime cục bộ: Vite optimizeDeps.include cubejs để chuyển CommonJS. Production build và 12 nhóm test toán học chạy lại thành công. THREE.Clock có cảnh báo deprecation từ React Three Fiber/Three.js, không phải lỗi runtime.

Kết quả Chrome cuối cùng với mã ổn định: 3/3 Playwright pass (50.1s), bao gồm kéo sticker thực, thay đổi ngoài lời giải, tính lại và tự động giải hoàn thành. Bài kiểm tra chính không nhận pageerror. localhost dev vẫn chạy tại http://127.0.0.1:5173/.
