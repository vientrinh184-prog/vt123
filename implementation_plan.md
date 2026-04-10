# Kế hoạch Triển khai: Hệ thống Quản lý Nhân sự Field (Smart Attendance & Tracking)

Dự án này nhằm mục đích xây dựng một giải pháp toàn diện bao gồm cả giao diện người dùng Mobile (dành cho nhân viên đi thị trường) và Web Dashboard (dành cho cấp quản lý, HR, Kế toán).

## User Review Required

> [!IMPORTANT]
> **Vui lòng xác nhận các quyết định thiết kế và công nghệ dưới đây trước khi tôi tiến hành lập trình:**
> 1. **Công nghệ Frontend**: Do môi trường hệ thống hiện tại không có sẵn Node.js/NPM, chúng ta sẽ sử dụng **HTML, JavaScript và Vanilla CSS thuần** để xây dựng ứng dụng (không sử dụng React/Vite hay Tailwind). 
>    - Ứng dụng sẽ được thiết kế Responsive cực kỳ linh hoạt (Mobile-first).
>    - Khi mở trên điện thoại (màn hình nhỏ), nó sẽ đóng vai trò là một "Mobile App" cho nhân viên field với các nút bấm lớn ở dưới (bottom navigation), tối ưu một tay.
>    - Khi mở trên máy tính, nó tự động dàn rộng và bổ sung không gian để hiển thị dưới dạng một "Web Dashboard" với thanh công cụ (sidebar) và các bảng biểu chi tiết.
> 2. **Dữ liệu giả lập (Mock Data)**: Trong nguyên mẫu (prototype) này, mọi thao tác cập nhật (Check-in, Check-out, Lịch trình, Tọa độ bản đồ, Tính lương) sẽ sử dụng dữ liệu tự sinh bằng JavaScript và lưu ở LocalStorage (giả lập chế độ offline). Dữ liệu này sẽ tự phản ánh lên giao diện ngay lập tức. Bạn có đồng ý với việc dùng Mock Data ở bước này không?

## Proposed Changes

Chúng ta sẽ tạo một codebase duy nhất tại thư mục làm việc, bao gồm:

### Cấu trúc dự án
#### [NEW] [index.html](file:///c:/Users/Asus/.gemini/antigravity/brain/b68787ef-12fc-4c58-8e99-31cf5364ed80/index.html)
Tệp giao diện chính cho toàn bộ ứng dụng (SPA).
#### [NEW] [styles.css](file:///c:/Users/Asus/.gemini/antigravity/brain/b68787ef-12fc-4c58-8e99-31cf5364ed80/styles.css)
Tệp định dạng giao diện, sử dụng CSS Variables để làm giao diện Dark/Light mode và phong cách Neumorphism/Glassmorphism hiện đại.
#### [NEW] [app.js](file:///c:/Users/Asus/.gemini/antigravity/brain/b68787ef-12fc-4c58-8e99-31cf5364ed80/app.js)
Tệp logic điều khiển. Xử lý chuyển trang, tính năng chấm công, bản đồ (giả lập), và dữ liệu nhân viên.

### Phân hệ 1: Giao diện Mobile App (Màn hình nhỏ)
- **Màn hình Dashboard**: Hiển thị tổng quan trong ngày, khu vực thông tin cá nhân và một nút **Check-in / Check-out** kích thước rất lớn ở trung tâm, sử dụng hiệu ứng lượn sóng (ripple/pulse) để thu hút thị giác.
- **Màn hình Attendance (Smart)**: Hiển thị giao diện "Quét khuôn mặt/Selfie" (một box camera ảo) và Bản đồ mini khoanh vùng bán kính hợp lệ từ cửa hàng. Có nút "Gửi dữ liệu offline" giả lập.
- **Màn hình Route & Task**: Danh sách lịch trình trong ngày, tích hợp tick-box (Đã hoàn thành / Chưa hoàn thành).
- **Màn hình Payroll**: Lịch hiển thị ngày công chấm màu (Chấm xanh: Đi làm đầy đủ; Chấm đỏ: Nghỉ phép/Đi trễ...) và nút "Mở phiếu lương".

---

### Phân hệ 2: Giao diện Web Dashboard (Màn hình lớn)
- **Live Tracking & Map**: Hiển thị bản đồ lớn toàn màn hình ở trung tâm (kèm các marker cho từng nhân sự), và cột danh sách nhân sự (Sidebar) hiển thị nhật ký thời gian thực.
- **Timesheet & Routing**: Bảng (Table) ngang liệt kê trạng thái đi làm, phân bổ lịch hiển thị dưới dạng biểu đồ Gantt mini hoặc list drag-and-drop cơ bản.
- **Approval Center**: Khung lưới hiển thị danh sách đơn xin nghỉ phép, các yêu cầu claim chi phí xăng xe với ảnh chụp biên lai, có nút Approve/Reject màu xanh/đỏ rõ ràng.
- **Analytics**: Biểu đồ giả lập thể hiện % hoàn thành task viếng thăm khách hàng trong tháng.

---

## Open Questions

> [!QUESTION]
> 1. Về thẩm mỹ và màu sắc, bạn có muốn giao diện theo tông màu nào cụ thể không? (Ví dụ: Chế độ sáng với màu xanh chủ đạo kiểu doanh nghiệp, hay phong cách Dark Mode đen huyền bí tối giản?)
> 2. Có màn hình hoặc tính năng nào trong danh sách trên mà bạn muốn tôi code ngay lập tức (ưu tiên trước) để bạn xem thử không?

## Verification Plan

### Manual Verification
- Mở file `index.html` trực tiếp trên trình duyệt Chrome/Edge.
- Sử dụng phím `F12` (Developer Tools) và bật chế độ **Device Toolbar (Ctrl+Shift+M)** để thu nhỏ giả lập màn hình iPhone/Android, quan sát cách UI phản hồi thành App Mobile.
- Tắt Device Toolbar để xem ở kích thước Desktop, kiểm tra giao diện Dashboard Quản trị.
- Tương tác với nút Check-in và xem trạng thái trong ngày có được cập nhật ở giao diện.
