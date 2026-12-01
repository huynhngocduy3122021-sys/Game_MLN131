# TÔI LÀ AI? – GIẢI MÃ VAI TRÒ XÃ HỘI

**Các giai cấp, tầng lớp và lực lượng xã hội tiêu biểu trong thời kỳ quá độ lên chủ nghĩa xã hội ở Việt Nam**

Bộ thẻ trình chiếu tối giản gồm **5 vòng**, mỗi vòng có 3 gợi ý và đáp án kèm giải thích. Năm danh tính là giai cấp công nhân, giai cấp nông dân, đội ngũ trí thức, đội ngũ doanh nhân và phụ nữ Việt Nam. Phụ nữ hiện diện trong nhiều giai cấp, tầng lớp; đây không phải một giai cấp riêng biệt. MC tự điều tiết và ghi điểm bên ngoài. Không có đồng hồ, bảng điểm, cấu hình đội, âm thanh, hiệu ứng ăn mừng hay cửa sổ tổng kết.

## Mở game

Mở `index.html` bằng Chrome, Edge hoặc Firefox. Giữ `index.html`, `style.css`, `script.js` và thư mục `assets` cùng nhau. Không cần cài đặt, tài khoản hay kết nối mạng để chơi; các liên kết nguồn ảnh cần kết nối mạng khi mở.

## Điều khiển

- Chọn một trong **5 vòng chơi**.
- Bấm **Mở gợi ý** hoặc thẻ kế tiếp để mở lần lượt 3 gợi ý.
- Bấm **Hiện đáp án** khi muốn công bố danh tính. Vẫn có thể mở các gợi ý còn lại để giải thích.
- Bấm **Vòng trước / Vòng tiếp**, hoặc chọn trực tiếp một vòng bất kỳ.
- Cuối vòng 5, bấm **Chơi lại** để xóa trạng thái thẻ và trở về vòng đầu.

Quay lại một vòng sẽ giữ các thẻ đã mở của vòng đó. Tải lại trang bắt đầu lại từ vòng 1.

Phím tắt: **H** mở gợi ý, **A** hiện đáp án, **N/P** hoặc **phím mũi tên phải/trái** chuyển vòng, **1–5** chọn vòng, **F** toàn màn hình. Có thể dùng F11 của trình duyệt trên máy tính.

## Bố cục

Tiêu đề, danh sách vòng, thẻ đáp án, cả 3 thẻ gợi ý và nút điều khiển được bố trí trong chiều cao màn hình. Không có bảng nổi che thẻ. Trên màn hình quá nhỏ hoặc khi phóng to nhiều, trang cho phép cuộn để giữ nội dung dễ đọc.

## Chỉnh nội dung

Mảng `QUESTIONS` ở đầu `script.js` chứa đúng 5 đáp án, 15 gợi ý và lời giải thích. Các gợi ý giữ nguyên theo đề bài; giải thích là diễn giải ngắn phục vụ ôn tập.

Mỗi đáp án có một ảnh lưu trong `assets`. Liên kết **Nguồn hình ảnh** bên dưới ảnh dẫn đến trang gốc. Ảnh vòng 2 ghi tác giả Wayne77 và giấy phép CC BY-SA 3.0. Ảnh doanh nhân và phụ nữ đến từ Báo Điện tử Chính phủ, với nguồn gắn trực tiếp dưới từng ảnh.

`style.css` chứa màu sắc và bố cục. `index.html` chứa tiêu đề và các thẻ giao diện.

## GitHub Pages

Đưa `index.html`, `style.css`, `script.js` và toàn bộ thư mục `assets` vào thư mục gốc của repository. Chọn **Settings → Pages → Deploy from a branch → main → / (root)**. Không cần build hoặc cài thư viện.

## Kiểm thử

Chỉ cần Node.js nếu muốn chạy kiểm thử, không cần Node.js để chơi:

```sh
node --check script.js
node --test tests/game.test.js
```

Kiểm tra đủ 5 đáp án/15 gợi ý, mở thẻ tuần tự, chuyển vòng, quay lại giữ trạng thái và chơi lại.
