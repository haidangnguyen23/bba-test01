# Kiến thức được học trong buổi 4

## 1. JavaScript - nâng cao

### 1.1 Phạm vi của biến
- Phạm vi (scope) xác định nơi mà biến có thể truy cập
- JavaScript có ba loại phạm vi:
    - Block scope (khối): biến được khai báo trong cặp ngoặc nhọn
        - var : không bị giới hạn bởi cặp ngoặc nhọn
        - let/const : bị giới hạn bởi cặp ngoặc nhọn. Ra ngoài bị undefined
    - Function scope (hàm): biến được khai báo trong một hàm
        - Cả let/var/const ra ngoài hàm đều bị undefined
    - Toàn cục (global): biến được khai báo ở một dòng code tự do, không nằm trong khối hay hàm

## 1.2 Break và Continue
- break dùng để thoát hoàn toàn khỏi vòng lặp ngay lập tức.
- continue dùng để bỏ qua phần còn lại của vòng lặp hiện tại và chuyển sang lần lặp tiếp theo.

## 1.3 Câu điều kiện nâng cao
- Câu điều kiện if…else: Thực thi code khác nhau cho trường hợp true và false.
- Câu điều kiện if…else…if: Kiểm tra nhiều điều kiện theo thứ tự.
- Ternary operator (toán tử điều kiện): Cách viết ngắn gọn cho if...else đơn giản.

## 1.4 Vòng lặp nâng cao
- **for...in Loop** Dùng để duyệt qua các thuộc tính (properties) của một object.
- **forEach Method** Method của Array để thực thi một function cho mỗi phần tử. Không thể dùng break hoặc continue.

## 1.5 Utils function
- Utils = tiện ích => Utils function là các hàm có sẵn của JavaScript, giúp việc code trở nên nhanh hơn, gọn hơn.
- 2 loại utils function thường sử dụng là:
    - String utils: các hàm xử lý chuỗi
    - Array utils: các hàm xử lý mảng

## 1.6 String utils
- Tổng quan các loại thao tác:
    - Bỏ khoảng trắng: Dùng hàm trim
    - Chuyển đổi chữ hoa → chữ thường và ngược lại: toUpperCase, toLowerCase
    - Kiểm tra chuỗi có bao gồm chuỗi con không: Dùng hàm includes
    - Tách chuỗi thành các phần: Dùng hàm split
    - Thay thế ký tự trong chuỗi: Dùng hàm replace

## 1.7 Array utils
- Tổng quan các loại thao tác với mảng:
    - Thêm phần tử vào mảng (push, unshift, splice)
    - Xóa phần tử khỏi mảng (pop, shift, splice)
    - Tìm kiếm (find, filter)
    - Biến đổi mảng (map)
    - Sắp xếp mảng (sort)