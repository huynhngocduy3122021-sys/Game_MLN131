# TÔI LÀ AI? – GIẢI MÃ VAI TRÒ XÃ HỘI

**Cơ cấu xã hội - giai cấp và liên minh giai cấp tầng lớp ở Việt Nam**

Bộ thẻ trình chiếu tối giản gồm **5 vòng chính + 3 vòng phụ**, mỗi vòng có 3 gợi ý và đáp án kèm giải thích. MC tự điều tiết và ghi điểm bên ngoài. Không có đồng hồ, bảng điểm, cấu hình đội, âm thanh, hiệu ứng ăn mừng hay cửa sổ tổng kết.

## Mở game

Mở `index.html` bằng Chrome, Edge hoặc Firefox. Giữ `index.html`, `style.css`, `script.js` và thư mục `assets` cùng nhau. Không cần cài đặt, tài khoản hay kết nối mạng để chơi; các liên kết nguồn ảnh cần kết nối mạng khi mở.

## Điều khiển

- Chọn một vòng trong danh sách **5 vòng chính / 3 vòng phụ**.
- Bấm **Mở gợi ý** hoặc thẻ kế tiếp để mở lần lượt 3 gợi ý.
- Bấm **Hiện đáp án** khi muốn công bố danh tính. Vẫn có thể mở các gợi ý còn lại để giải thích.
- Bấm **Vòng trước / Vòng tiếp**, hoặc chọn trực tiếp một vòng bất kỳ.
- Sau vòng chính 5, nút **Sang vòng phụ** mở vòng phụ 1.
- Cuối vòng phụ 3, bấm **Chơi lại** để xóa trạng thái thẻ và trở về vòng đầu.

Quay lại một vòng sẽ giữ các thẻ đã mở của vòng đó. Tải lại trang bắt đầu lại từ vòng 1.

Phím tắt: **H** mở gợi ý, **A** hiện đáp án, **N/P** hoặc **phím mũi tên phải/trái** chuyển vòng, **1–8** chọn vòng, **F** toàn màn hình. Có thể dùng F11 của trình duyệt trên máy tính.

## Bố cục

Tiêu đề, danh sách vòng, thẻ đáp án, cả 3 thẻ gợi ý và nút điều khiển được bố trí trong chiều cao màn hình. Không có bảng nổi che thẻ. Trên màn hình quá nhỏ hoặc khi phóng to nhiều, trang cho phép cuộn để giữ nội dung dễ đọc.

## Chỉnh nội dung

Mảng `QUESTIONS` ở đầu `script.js` chứa đủ 8 đáp án, 24 gợi ý và lời giải thích. `MAIN_ROUNDS = 5` chia 5 vòng đầu thành vòng chính, 3 vòng sau thành vòng phụ. Các gợi ý giữ nguyên theo đề bài; giải thích là diễn giải ngắn phục vụ ôn tập.

Mỗi đáp án có một ảnh lưu trong `assets`. Liên kết **Nguồn hình ảnh** bên dưới ảnh dẫn đến trang gốc. Ảnh vòng 2 ghi tác giả Wayne77 và giấy phép CC BY-SA 3.0. Với vòng 5–7, một số liên kết trong tài liệu nguồn không có ảnh trực tiếp hoặc không truy cập được, nên trò chơi dùng ảnh minh họa từ bài viết phù hợp khác và liên kết đến đúng bài đó.

`style.css` chứa màu sắc và bố cục. `index.html` chứa tiêu đề và các thẻ giao diện.

## GitHub Pages

Đưa `index.html`, `style.css`, `script.js` và toàn bộ thư mục `assets` vào thư mục gốc của repository. Chọn **Settings → Pages → Deploy from a branch → main → / (root)**. Không cần build hoặc cài thư viện.

## Kiểm thử

Chỉ cần Node.js nếu muốn chạy kiểm thử, không cần Node.js để chơi:

```sh
node --check script.js
node --test tests/game.test.js
```

Kiểm tra đủ 8 đáp án/24 gợi ý, mở thẻ tuần tự, chuyển giữa vòng chính và vòng phụ, quay lại giữ trạng thái và chơi lại.

Game
