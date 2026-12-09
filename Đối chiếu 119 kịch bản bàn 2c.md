# Đối chiếu bàn 2c (thuc-hanh-tu-do.html) với kịch bản tương tác tự do (119 mục)

Nguồn: tài liệu đặc tả TN 2c của ChatGPT (link thứ tư). Đã loại khỏi bảng 11 mục không đưa vào phạm vi thao tác của bàn 2c (B14, C05, C06, C11, C12, C13, E03, E06, E07, S07, S08). Các chức năng đặc tả đã chủ động lược bỏ (bật / tắt nguồn LabQuest, Bluetooth độc lập, lưu nhiều lần đo, kéo thả màng bọc…) không có trong bảng.

Ngày kiểm: 2026-12-09. Cách kiểm: **Chạy thử** = bộ kiểm thử tự động `kiem-thu-2c.js` điều khiển bàn 2c trong trình duyệt rồi đọc lại trạng thái; **Theo mã** = đọc mã, không có kịch bản chạy riêng.

Tất cả các mục còn lại trong bảng đều ✅ đạt.

## Tổng hợp

| Nhóm | Số mục |
|---|---|
| A – Thao tác với hạt | 12 |
| B – Hộp diêm và que diêm | 15 |
| C – Que diêm vào bình và khí | 11 |
| D – Màng bọc thực phẩm | 10 |
| E – Đồng hồ | 9 |
| F – Lắp đặt đầu dò | 14 |
| G – Nguồn điện và kết nối LabQuest | 10 |
| H – Thu thập dữ liệu CO₂ | 18 |
| S – Kịch bản tổng hợp | 20 |
| **Tổng** | **119** |

Số mục có chạy thử: 110/119. Số mục chỉ xem mã: 9/119.

Chưa kiểm: kéo thả / quẹt diêm bằng chuột thật cho từng mục (bộ kiểm thử gọi hàm của bàn và dựng trạng thái khí qua cầu `window.__t2c`), mobile / tablet, hiệu chuẩn mô hình khí (hệ số CO₂ mỗi que, tốc độ thoát khí, mức ức chế hô hấp là số minh hoạ).

## Đã làm trong ba giai đoạn

- **Hạt và LabQuest tự do:** lấy hạt ra bằng nhíp hoặc bấm vào hạt, chuyển hạt giữa hai bình bằng kéo bình; gắn 1–2 đầu dò, bật nguồn riêng, đo 1–5 phút như bàn 2a và 2b.
- **Que diêm và khí:** hộp 6 que, thả que đang cháy vào bình nào cũng được, mỗi bình có CO₂ / O₂ riêng; que cháy ~3 giây rồi cộng CO₂ (ít dần khi O₂ cạn); màng bọc từng bình; bình hở thì CO₂ thoát dần; giữ nguyên CO₂ ban đầu khi bắt đầu đo; chặn gắn đầu dò và chặn đo khi que còn cháy.
- **Đánh giá và nhật ký:** bảng 11 tiêu chí tự đánh giá (không bắt buộc bình 1 là đối chứng) và nhật ký thao tác trên màn hình LabQuest.


## A – Thao tác với hạt

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| A01 | ✅ | Chạy thử | Cùng lượng hạt: đạt điều kiện đồng nhất mẫu vật |
| A02 | ✅ | Chạy thử | Lượng hạt khác nhau: mục "cùng lượng" chưa đạt |
| A03 | ✅ | Chạy thử | Chỉ bình 1 có hạt, bình 2 không có mẫu |
| A04 | ✅ | Chạy thử | Chỉ bình 2 có hạt |
| A05 | ✅ | Chạy thử | Không hạt vẫn đo được; đánh giá báo thiếu mẫu |
| A06 | ✅ | Chạy thử | Nhíp gắp thêm hạt nhiều lần, cộng dồn |
| A07 | ✅ | Chạy thử | Lấy bớt hạt: còn 3 phần |
| A08 | ✅ | Chạy thử | Lấy hết hạt: về 0 |
| A09 | ✅ | Chạy thử | Chuyển hạt: 4/2 → 3/3 |
| A10 | ✅ | Chạy thử | Thêm hạt vào bình đã xử lý diêm: hạt tiếp xúc khí hiện tại |
| A11 | ✅ | Chạy thử | Bình đã đủ hạt: nhíp không gắp thêm |
| A12 | ✅ | Chạy thử | Giới hạn lượng hạt tối đa mỗi bình (8 phần) |

## B – Hộp diêm và que diêm

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| B01 | ✅ | Chạy thử | Lấy que diêm (quẹt ra khỏi hộp): que đang cháy, hộp còn 5 que |
| B02 | ✅ | Chạy thử | Không lấy que: không có quá trình cháy |
| B03 | ✅ | Chạy thử | Lấy nhiều que: hộp còn 4 que |
| B04 | ✅ | Chạy thử | Quẹt que: chuyển sang đang cháy |
| B05 | ✅ | Theo mã | Kéo ngắn rồi thả: báo "hãy giữ và kéo nhanh que diêm qua hộp để quẹt", que không cháy |
| B06 | ✅ | Theo mã | Chỉ quẹt khi kéo đủ xa; thả sớm thì không tính, không trừ que |
| B07 | ✅ | Chạy thử | Quẹt lại que đang cháy: báo "Que diêm đang cháy", không tạo thêm que |
| B08 | ✅ | Theo mã | Que đã tắt nằm lại trong bình, không quẹt lại được; mỗi lần quẹt là một que mới |
| B09 | ✅ | Theo mã | Que cháy ngoài bình tự hết sau 20 giây, không làm đổi CO₂ của bình |
| B10 | ✅ | Theo mã | Que cháy hết ngoài bình: báo "đã cháy hết", chuyển sang đã tắt |
| B11 | ✅ | Chạy thử | Lấy que mới sau que trước đã tắt |
| B12 | ✅ | Chạy thử | Đốt hai que lần lượt: mỗi bình một que |
| B13 | ✅ | Theo mã | Mỗi bình có bộ đếm cháy riêng; trên tay chỉ cầm một que mỗi lần |
| B15 | ✅ | Theo mã | Que đang cháy hoặc đã tắt không có đích là hộp diêm nên không trả về được |
| B16 | ✅ | Chạy thử | Hết que: báo "Đã hết que diêm trong hộp" |

## C – Que diêm vào bình và khí

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| C01 | ✅ | Chạy thử | Que vào bình 1: CO₂ bình 1 lên khoảng 2720 ppm |
| C02 | ✅ | Chạy thử | Que vào bình 2: CO₂ bình 2 lên khoảng 2720 ppm |
| C03 | ✅ | Chạy thử | Không que: hai bình không xử lý |
| C04 | ✅ | Chạy thử | Cả hai bình đều cháy: cả hai CO₂ cao |
| C07 | ✅ | Chạy thử | Bình không hạt: CO₂ do cháy tăng, không có hô hấp |
| C08 | ✅ | Chạy thử | Bình đậy nút: yêu cầu mở nút |
| C09 | ✅ | Chạy thử | Bình có đầu dò: yêu cầu rút đầu dò |
| C10 | ✅ | Chạy thử | Hai que trong một bình: CO₂ 4487 ppm (< 2 lần một que), O₂ giảm còn 17,7% |
| C14 | ✅ | Chạy thử | Que tự tắt sau khoảng 3 giây |
| C15 | ✅ | Chạy thử | Thêm que vào bình đã xử lý: CO₂ 2720 → 4216 ppm |
| C16 | ✅ | Theo mã | Thả que sai vị trí: que về hộp |

## D – Màng bọc thực phẩm

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| D01 | ✅ | Chạy thử | Đậy màng bọc bình 1 |
| D02 | ✅ | Chạy thử | Đậy màng bọc bình 2 |
| D03 | ✅ | Chạy thử | Đậy cả hai bình |
| D04 | ✅ | Chạy thử | Không đậy: hai bình hở |
| D05 | ✅ | Chạy thử | Đậy trước khi cho que: yêu cầu mở nút / mở bình |
| D06 | ✅ | Chạy thử | Đậy ngay lúc que đang cháy: giữ CO₂ |
| D07 | ✅ | Chạy thử | Đậy sau khi que đã tắt: ghi nhận khí lúc đậy |
| D08 | ✅ | Chạy thử | Mở màng khi que đang cháy: bình hở |
| D09 | ✅ | Chạy thử | Mở màng sau khi tắt: CO₂ thoát dần |
| D10 | ✅ | Chạy thử | Đậy lại sau khi mở |

## E – Đồng hồ

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| E01 | ✅ | Chạy thử | 00:05:00 |
| E02 | ✅ | Chạy thử | Đặt 3 phút: 180 giây |
| E04 | ✅ | Chạy thử | Không chỉnh: đo 5 phút mặc định |
| E05 | ✅ | Chạy thử | Đặt nhưng chưa bắt đầu: chưa đếm |
| E08 | ✅ | Chạy thử | Tạm dừng bộ đếm |
| E09 | ✅ | Chạy thử | Tiếp tục |
| E10 | ✅ | Chạy thử | Đặt lại: xoá bộ đếm, giữ trạng thái mẫu và khí |
| E11 | ✅ | Chạy thử | Làm nhanh khi que đang cháy: que tắt sớm hơn |
| E12 | ✅ | Chạy thử | Tua sau khi que tắt: không đốt lại |

## F – Lắp đặt đầu dò

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| F01 | ✅ | Chạy thử | Hai đầu dò vào hai bình |
| F02 | ✅ | Chạy thử | Chỉ bình 1 |
| F03 | ✅ | Chạy thử | Chỉ bình 2 |
| F04 | ✅ | Chạy thử | Không đầu dò: không đo |
| F05 | ✅ | Chạy thử | Đầu dò khác số thứ tự: theo bình thực tế |
| F06 | ✅ | Chạy thử | Hai đầu dò cùng miệng bình: không cho |
| F07 | ✅ | Theo mã | Thả sai vị trí: đầu dò về chỗ nghỉ |
| F08 | ✅ | Chạy thử | Bình không hạt vẫn đo thành phần khí hiện tại |
| F09 | ✅ | Chạy thử | Bình có que đang cháy: không gắn đầu dò, yêu cầu chờ que tắt |
| F10 | ✅ | Chạy thử | Tháo trước khi đo |
| F11 | ✅ | Chạy thử | Tháo trong khi đo: kênh không còn dữ liệu mới |
| F12 | ✅ | Chạy thử | Gắn lại: có dữ liệu lại nếu đầu dò bật |
| F13 | ✅ | Chạy thử | Hoán đổi hai đầu dò |
| F14 | ✅ | Chạy thử | Tháo sau khi đo: giữ dữ liệu |

## G – Nguồn điện và kết nối LabQuest

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| G01 | ✅ | Chạy thử | Bật cả hai |
| G02 | ✅ | Chạy thử | Chỉ đầu dò 1 |
| G03 | ✅ | Chạy thử | Chỉ đầu dò 2 |
| G04 | ✅ | Chạy thử | Không bật đầu dò: báo chưa có đầu dò vừa gắn vừa bật nguồn |
| G05 | ✅ | Chạy thử | Kết nối cả hai |
| G06 | ✅ | Chạy thử | Một kênh |
| G07 | ✅ | Chạy thử | Nút Bật nguồn và kết nối tự bật mọi đầu dò đang gắn |
| G08 | ✅ | Chạy thử | Tắt đầu dò: mất kênh |
| G09 | ✅ | Chạy thử | Tắt khi đo: kênh gián đoạn |
| G10 | ✅ | Chạy thử | Đo khi chưa làm nóng: chạy kèm cảnh báo |

## H – Thu thập dữ liệu CO₂

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| H01 | ✅ | Chạy thử | 5 phút = 300 giây |
| H02 | ✅ | Chạy thử | 3 phút: đo được, đánh giá chưa đủ |
| H03 | ✅ | Chạy thử | Giới hạn tối đa 5 phút |
| H04 | ✅ | Chạy thử | Hai kênh đồng thời, mỗi kênh 5 phút |
| H05 | ✅ | Chạy thử | Một đầu dò: một kênh |
| H06 | ✅ | Chạy thử | Không đầu dò hợp lệ: không đo |
| H07 | ✅ | Chạy thử | Một đầu dò ngoài bình: không có dữ liệu |
| H08 | ✅ | Chạy thử | Đo khi chưa xử lý diêm: khí hiện tại (420 ppm) |
| H09 | ✅ | Chạy thử | Đo bình đã xử lý diêm: CO₂ ban đầu cao, giữ đúng số lúc bắt đầu đo |
| H10 | ✅ | Chạy thử | Bình có ngọn lửa: không gắn đầu dò / không đo |
| H11 | ✅ | Chạy thử | Tạm dừng thu thập |
| H12 | ✅ | Chạy thử | Tạm dừng rồi tiếp tục |
| H13 | ✅ | Chạy thử | Đo đủ 5 phút tự kết thúc |
| H14 | ✅ | Chạy thử | Bấm đo sau khi xong: không chạy, yêu cầu Đo lại |
| H15 | ✅ | Chạy thử | Đồ thị cập nhật theo dữ liệu thu thập |
| H16 | ✅ | Chạy thử | Phiếu theo từng phút |
| H17 | ✅ | Chạy thử | Khoá chỉnh thời lượng khi đang đo |
| H18 | ✅ | Chạy thử | Đo lại: xoá dữ liệu, giữ trạng thái khí |

## S – Kịch bản tổng hợp

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| S01 | ✅ | Chạy thử | Bình 1 đối chứng, bình 2 một que: có hai điều kiện khí |
| S02 | ✅ | Chạy thử | Đảo vai trò: bình 1 xử lý diêm |
| S03 | ✅ | Chạy thử | Không xử lý: không có khác biệt CO₂ ban đầu |
| S04 | ✅ | Chạy thử | Cả hai bình một que: CO₂ tương đương, không còn đối chứng |
| S05 | ✅ | Chạy thử | Số que khác nhau: khí khác nhau |
| S06 | ✅ | Chạy thử | Nhiều que liên tiếp: CO₂ 2720 → 5720 ppm, O₂ 16,1% |
| S09 | ✅ | Chạy thử | Cùng lượng hạt ít hơn chuẩn: vẫn so sánh được |
| S10 | ✅ | Chạy thử | Hai bình khác lượng hạt: đánh giá báo |
| S11 | ✅ | Chạy thử | Bình xử lý diêm không có hạt: không có nguồn CO₂ từ hô hấp |
| S12 | ✅ | Chạy thử | Bình đối chứng không có hạt: hai bình không đồng nhất mẫu |
| S13 | ✅ | Chạy thử | Không hạt, một bình có diêm: CO₂ cao, gần như không đổi |
| S14 | ✅ | Chạy thử | Đậy kín ngay: giữ CO₂ sau 60 giây |
| S15 | ✅ | Chạy thử | Không đậy: CO₂ thoát về môi trường |
| S16 | ✅ | Chạy thử | Chờ tắt rồi mới đậy: CO₂ ban đầu thấp hơn đậy ngay |
| S17 | ✅ | Chạy thử | Đậy khi đang cháy, sau đó mở: CO₂ thay đổi theo trao đổi khí |
| S18 | ✅ | Chạy thử | Mở bình lâu trước khi gắn đầu dò: khác biệt giữa hai bình giảm |
| S19 | ✅ | Chạy thử | Chỉ đo bình 1: không đủ dữ liệu so sánh |
| S20 | ✅ | Chạy thử | Chỉ đo bình đã xử lý diêm |
| S21 | ✅ | Chạy thử | Dừng sau 3 phút: có dữ liệu, chưa đủ 5 phút |
| S22 | ✅ | Chạy thử | Đo lại không đổi mẫu: xoá dữ liệu, giữ trạng thái |
