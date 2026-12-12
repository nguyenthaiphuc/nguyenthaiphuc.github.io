# Arcade Collection — Bộ Sưu Tập 6 Game HTML

Bộ sưu tập gồm **6 tựa game HTML5 Canvas & WebGL** độc lập, không phụ thuộc thư viện ngoài. Mỗi trò chơi nằm gọn trong một file `.html` duy nhất, tích hợp đồ họa riêng biệt, âm thanh tổng hợp bằng Web Audio API và lưu kỷ lục cục bộ qua `localStorage`.

Mở [`index.html`](index.html) để truy cập Hub chọn game với ảnh xem trước chuyển động theo thời gian thực.

## Danh sách trò chơi

| # | Tên game | File | Phong cách đồ họa | Tóm tắt & Điều khiển |
|---|----------|------|-------------------|----------------------|
| 1 | **Luminal Drift** | [`01-luminal-drift.html`](01-luminal-drift.html) | Bioluminescent Parallax | Lướt giữa cực quang, xuyên vòng cộng hưởng, né bão hắc ám. **Chuột / `Space` / `W`**: bay lên · **`S` / `↓`**: lao xuống · **`Shift` / `E` / Chuột phải**: Xung Quang. |
| 2 | **Aether Bastion** | [`02-aether-bastion.html`](02-aether-bastion.html) | Deformable Cyber-Grid | Đấu trường vector với lưới vật lý co giãn theo vụ nổ, nâng cấp hỏa lực. **`WASD` / Mũi tên**: di chuyển · **Chuột / `F`**: ngắm & tự bắn · **`Space` / Chuột phải**: EMP Nova · **`Shift`**: lướt pha. |
| 3 | **Solaris Odyssey** | [`03-solaris-odyssey.html`](03-solaris-odyssey.html) | True 3D WebGL Shaders | Phi cơ 3D vượt hẻm núi Synthwave hướng về mặt trời. **`A`/`D` hoặc `◀`/`▶`**: lái · **`Space` / `W` / `▲`**: nhảy phản lực · **`Shift` / `E`**: Hyper-Warp. |
| 4 | **Chrono Alchemist** | [`04-chrono-alchemist.html`](04-chrono-alchemist.html) | Arcane Jewel-Cascade RPG | Ghép đá quý nguyên tố tích Mana, tạo Bom Cổ Ngữ & Tinh Cầu, tung phép thuật (**Thiên Hỏa**, **Ngưng Đọng**, **Bão Nguyên Tố**) đánh bại Hộ Vệ Thời Gian qua từng tầng tháp. |
| 5 | **Koi & Lanterns** | [`05-koi-lanterns.html`](05-koi-lanterns.html) | Sumi-e & Water Ripple Garden | Hồ sen thủy mặc với cá chép Koi chuyển động theo đốt sống, dẫn cá con về Đèn Lồng Nguyệt Môn. Có 2 chế độ: **Hòa Điệu (Thử thách)** và **Thiền Tịnh (Zen)**. **Click / `Space`**: tạo Sóng Thanh Tẩy. |
| 6 | **Dead Bastion 3D** | [`06-dead-bastion.html`](06-dead-bastion.html) | 3D WebGL Shadow-Mapped Survival | Sinh tồn hậu tận thế 3D với ánh sáng & bóng đổ thời gian thực, chiếm 5 khu vực, xây căn cứ & cử đội chiến đấu. **`WASD` / Mũi tên**: di chuyển · **Chuột trái**: bắn · **`1–4` / Lăn chuột**: đổi vũ khí · **`Space` / `Shift`**: lướt · **`G` / Chuột phải**: lựu đạn · **`Q`/`R`/`M`**: hồi máu / nạp đạn / bản đồ. |

## Cách chơi trên máy

1. **Mở trực tiếp**: Mở file [`index.html`](index.html) (hoặc từng file game `.html`) bằng trình duyệt web hiện đại (Chrome, Edge, Firefox...).
2. **Hoặc chạy qua HTTP server cục bộ**:
   ```bash
   python -m http.server 8000
   ```
   Sau đó truy cập `http://localhost:8000`.

## Triển khai lên GitHub Pages

Vì [`index.html`](index.html) nằm tại thư mục gốc và toàn bộ liên kết đều là đường dẫn tương đối, sau khi push repository lên GitHub bạn có thể bật hosting miễn phí ngay lập tức:

1. Vào **Settings → Pages** của repository trên GitHub.
2. Ở mục **Build and deployment → Source**, chọn **Deploy from a branch**.
3. Chọn nhánh `main` và thư mục `/ (root)`, sau đó nhấn **Save**.
