# Kiến thức được học trong buổi 2
## 1. Version control system
- Quản lý phiên bản dễ dàng
    - Xem lịch sử thay đổi
    - Quay trở về phiên bản cũ
- Các loại VCS
    - Local: lưu ở máy cá nhân
    - Centralize: Lưu ở 1 máy chủ tập trung
    - Distributed: lưu ở nhiều máy khác nhau
- Phổ biến nhất là Distributed Version Control System (**DVCS**)

## 2. Git
### 2.1 Lịch sử
- Cha đẻ của Git cũng là cha đẻ của hệ điều hành Linux - Linux Torvalds
- Git là DVCS phổ biến nhất thế giới:
    - Dễ dùng, tính năng vượt trội
    - Free
    - Phổ biến

### 2.2 Git & GitHub

| Git | GitHub |
|-----|--------|
| Phần mềm | Dịch vụ web |
| Command line tool | Công cụ có giao diện |
| Đưa file vào Git repository | Nơi đẻ update Git repo lên|

### 2.3 Git (three states)
- Có 3 vùng:
    - Working Directory: Các file mới hoặc file có thay đổi (màu đỏ)
    - Staging Area: Các file đưa vào vùng chuẩn bị commit (màu xanh)
    - Repository: Các phiên bản commit (màu xám)

### 2.4 Git - Cấu hình
- Câu lệnh "git config --global" để mặc định cho toàn bộ các repo trên máy tính
- Câu lệnh "git config" để set riêng trong từng repo (đứng lại terminal của repo đó)

### 2.5 Một số câu lệnh Git
- Git status: Xem trạng thái file
- Git log: Kiểm tra danh sách commit (lịch sử commit)

### 2.6 Git - commit convention
- Dùng convention sau: **(type): (short_desciption)**
    - type: loại commit
        - chore: sửa nhỏ lẻ, xóa file không dùng tới
        - feat: thêm tính năng mới, TCs mới
        - fix: sửa lỗi test trước đó
    - short_description: mô tả ngắn gọn


## 3. JavaScript
- JS chạy được do browser engine support
    - Edge: Chaka
    - Chrome: SpiderMonkey
    - Firefox: V8
- Khi chạy trên máy tính => Không có browser engine
    - Cần có công cụ khác để chạy (NodeJS)

## 4. JavaScript basic

### 4.1 Comment
- Comment là cách “vô hiệu hoá” tạm thời một đoạn code

### 4.2 Biến, hằng
- Biến là khái niệm cơ bản nhất trong lập trình => Biến có thể thay đổi được
- Khai báo biến: <từ khoá> <tên biến> = <giá trị>
- var và let khác nhau thế nào
    - let ra đời sau, là cú pháp hiện đại và an toàn hơn
    - var ra đời trước, cú pháp cũ, ít sử dụng
- Hằng là các giá trị không thay đổi được
- Khai báo hằng: <từ khoá> <tên hằng> = <giá trị>

### 4.3 Kiểu dữ liệu (Data Type)
- Trong JavaScript, có 8 kiểu dữ liệu, chia làm 2 nhóm chính:
    - Kiểu nguyên thuỷ (primitive types)
    - Kiểu tham chiếu (reference types)
- Cách để biết một biến có kiểu dữ liệu gì:
    - Đọc code xem khai báo thế nào
    - Sử dụng hàm typeof: typeof <variable>

### 4.4 Toán tử so sánh
- Toán tử so sánh dùng để so sánh 2 toán hạng. Kết quả trả về ở dạng boolean
- Chia làm ba nhóm:
    - So sánh bằng: == và ===
    - So sánh không bằng: !
    - So sánh lớn hơn, nhỏ hơn: >, <, <=, >=
- Khi nào thì so sánh hai bằng (==), khi nào thì so sánh ba bằng (===)
    - Luôn dùng so sánh ba bằng
    - Chỉ sử dụng == khi có chủ đích, muốn so sánh mà không quan tâm tới kiểu dữ liệu.

### 4.5 Toán tử logic
- Toán tử logic dùng để kết hợp nhiều điều kiện và trả về boolean
    - && (AND): trả về đúng nếu cả 2 vế của mệnh đề đúng
    - || (OR): trả về đúng nếu một trong 2 vế của mệnh đề đúng

### 4.6 Toán tử một ngôi
- Toán tử một ngôi là toán tử chỉ cần một toán hạng để thực hiện
- Hai loại:
    - Prefix: toán tử nằm ở phía trước - tăng trước, trả về sau (++x; --x;)
    - Postfix: toán tử nằm ở phía sau - trả về trước, tăng sau (x++; x--;)

### 4.7 Toán tử toán học
- Toán tử toán học tương tự như các phép tính cộng trừ nhân chia đã được học

### 4.8 Câu điều kiện
- Câu điều kiện dùng để kiểm tra một đoạn logic trước khi chạy. Nếu điều kiện đúng thì mới chạy
- Trong JavaScript, có các loại câu điều kiện:
    - if
    - if…else
    - if…else if…else
    - switch…case

### 4.9 Vòng lặp
- Vòng lặp dùng để lặp lại 1 đoạn logic.Có thể lặp một số lần nhất định, hoặc lặp vô hạn, tuỳ theo điều kiện dừng
- Cú pháp vòng lặp for (i)
for (<điều kiện khởi tạo>; <điều kiện lặp>; <cập nhật>) {
// code
}
- Trong đó:
    - Điều kiện khởi tạo: chạy một lần duy nhất, khi vòng lặp bắt đầu.
    - Điều kiện lặp: nếu đúng thì chạy tiếp, sai thì dừng.
    - Cập nhật: chạy vào mỗi cuối vòng lặp, để thay đổi giá trị của biến đếm.

## 5. VSCode
- Format code
    - Mac: Option + Shift + F
    - Window: Alt + Shift + F