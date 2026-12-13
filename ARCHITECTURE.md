# Kiến trúc CubeLab

## Nguồn trạng thái

`src/core/engine.ts`: 54 ký tự theo thứ tự URFDLB, mỗi mặt đọc theo hàng khi nhìn trực diện. Mỗi slot có vị trí nguyên và pháp tuyến nguyên. Các nước xoay hoán vị slot bằng phép quay bội 90 độ. Không tích lũy vị trí/quaternion hiển thị vào engine.

Đối chiếu sáu phép quay cơ bản với mô hình cubie độc lập của cubejs bằng unit test. M, E, S, wide move và whole rotation cùng dùng phép quay hình học. Đổi góc nhìn camera không đổi hệ quy chiếu notation.

## Luồng hành động

Zustand giữ trạng thái, active turn, queue, history và redo stack. Scene nội suy góc trên nhóm tầng trong thời gian hữu hạn. Khi hoàn tất, `finish()` commit một hoán vị nguyên, reset phép quay hiển thị, lấy nước tiếp theo. Preview dùng góc sin đi/về và không commit. Reset/import xóa queue và active.

Lời giải bị vô hiệu khi thao tác đang chạy. Hook đợi 100ms sau khi trạng thái ổn định rồi gửi snapshot và request ID sang Web Worker. Worker tạo bảng Kociemba một lần cho vòng đời worker. Kết quả chỉ được nhận khi cả ID lẫn trạng thái khớp trạng thái hiện tại, không có animation đang chạy. Kết quả cũ vẫn có thể tiêu tốn CPU đến khi hoàn tất nhưng không được hiển thị. Auto solve thực hiện từng nước và cho phép thao tác ngoài kế hoạch; worker tính lại khi trạng thái ổn định.

## Bộ giải và xác minh

`src/solver/solve.ts`: validate → chuẩn hóa màu theo tâm → Cube.fromString → Two-Phase solve → áp dụng toàn chuỗi trên bản sao trạng thái gốc → yêu cầu sáu mặt đồng màu. Không dùng lịch sử làm thuật toán giải. Lời giải hiệu quả nhưng không cam kết tối ưu.

Validator kiểm tra 54 ô, số lượng màu, 24 định hướng tâm hợp lệ, round trip facelets/cubies, duy nhất viên góc/cạnh, tổng xoắn mod 3, tổng lật mod 2, parity góc/cạnh. Round trip ngăn parser cubejs mặc định một viên chưa nhận diện thành viên khác.

## Học và luyện tập

`src/data/lessons.ts`: phát hiện điều kiện cạnh/góc đã giải cho bảy giai đoạn, trắng ở D sau chuẩn hóa tâm. Đây là nhận diện mục tiêu, chưa phải thuật toán sinh lộ trình LBL. Công thức luyện tập tạo trạng thái từ nghịch đảo công thức và có kiểm thử hồi phục. CFOP hiện là tập công thức chọn lọc, chưa phải case classifier.

## Lưu trữ và hiệu năng

LocalStorage lưu state/history/redo/theme/speed/favorites/records. Không lưu queue dở dang. Solver nằm ngoài main thread. Scene giới hạn DPR 1.5, không tải environment HDR hoặc texture bên ngoài, dùng ánh sáng trực tiếp và contact shadow. Các phép quay hiển thị không đi qua React state theo từng frame. Khởi tạo Worker mới sau reload cần tạo lại bảng.

Khi người dùng thực hiện đúng nước đầu của lời giải, store giữ lại suffix và hook áp dụng suffix trên bản sao để xác minh lại. Trạng thái sai hướng dẫn xóa suffix và yêu cầu Worker giải mới. Điều này tránh tìm lại toàn bộ chuỗi không cần thiết trong auto solve. Vite optimizeDeps include cubejs là bắt buộc vì runtime cục bộ dùng CommonJS.
