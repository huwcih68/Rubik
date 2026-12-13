# Chuyển động

Mỗi nước xoay mặc định 480ms ở 1×. Nội suy smoothstep t²(3−2t) đạt đúng bội 90° ở cuối. Không dùng góc hiển thị để suy ra trạng thái toán học. Preview dùng sin(πt) quay đi và quay về mà không cập nhật state/history.

Tốc độ: 0.25×, 0.5×, 1×, 1.5×, 2×, 3×. Reduced motion rút animation về 60ms và tắt CSS transition. Camera dùng nội suy theo delta thời gian, dừng khi tới mục tiêu rồi giao lại OrbitControls.

Hướng dẫn gồm highlight thân các viên thuộc tầng, mũi tên cong 3D với đầu mũi tên theo dấu góc quay và ký hiệu lớn. Hướng xoay theo hệ mặt Rubik cố định, camera thay đổi không đảo notation. Nút nhìn vào mặt đưa camera tới góc quan sát tương ứng. Tương tác kéo suy ra trục nằm trên mặt, tầng từ tọa độ viên và chiều từ vector chiếu lên camera.

Hover nâng nút 1px, nhấn thu 0.97. Hoàn thành chuyển dấu kiểm sang xanh. Không có chuyển động trang trí chạy vô hạn.
