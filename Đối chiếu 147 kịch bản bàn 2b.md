# Đối chiếu bàn 2b (thuc-hanh-tu-do.html) với kịch bản tương tác tự do (147 mục)

Nguồn: tài liệu đặc tả TN b của ChatGPT (link thứ ba). Đã loại khỏi bảng 10 mục không đưa vào phạm vi thao tác của bàn 2b (A12, D10, E18, F07, G11, H17, H23, S20, S21, S24). Các chức năng Bluetooth độc lập, bật / tắt nguồn LabQuest, đo CO₂ ngoài bình và lưu nhiều lần đo riêng nằm ngoài phạm vi theo chính đặc tả.

Ngày kiểm: 2026-12-09. Cách kiểm: **Chạy thử** = bộ kiểm thử tự động `kiem-thu-2b.js` điều khiển bàn 2b trong trình duyệt rồi đọc lại trạng thái; **Theo mã** = đọc mã, không có kịch bản chạy riêng.

Tất cả các mục còn lại trong bảng đều ✅ đạt.

## Tổng hợp

| Nhóm | Số mục |
|---|---|
| A – Thao tác với hạt | 14 |
| B – Rót nước | 17 |
| C – Gạn nước | 12 |
| D – Nút đậy bình | 9 |
| E – Đồng hồ và thời gian ngâm | 17 |
| F – Lắp đặt đầu dò | 16 |
| G – Nguồn điện và kết nối LabQuest | 11 |
| H – Thu thập dữ liệu CO₂ | 21 |
| S – Kịch bản tổng hợp | 30 |
| **Tổng** | **147** |

Số mục có chạy thử: 143/147. Số mục chỉ xem mã: 4/147.

Chưa kiểm: kéo thả bằng chuột thật cho từng mục (bộ kiểm thử gọi hàm của bàn và dựng trạng thái trực tiếp, riêng một số mục rót / gạn / đậy nút chạy hoạt cảnh thật), mobile / tablet, đối chiếu số CO₂ với dữ liệu thực nghiệm (số liệu chỉ là mô phỏng).

## Đã làm trong bốn giai đoạn

- **Hạt, nước, gạn, nút:** đổ hạt từng 25 g (tối đa 100 g/bình, đĩa 150 g), rót / gạn từng 75 ml (cốc 450 ml, tối đa 200 ml tuỳ lượng hạt), bấm vào hạt để lấy bớt. Trạng thái hạt (khô, ẩm lẫn khô, ngập một phần, ngập, ngâm đủ rồi gạn) tính theo khối lượng, lượng nước và thời gian ngâm thật của từng bình.
- **Đồng hồ:** một đồng hồ chung, mặc định 1 giờ, chỉnh / chạy / tạm dừng / đặt lại tự do; thời gian ngâm cộng riêng cho bình có hạt và có nước.
- **Đầu dò và LabQuest:** 1–3 đầu dò, bật nguồn riêng, đo 1–5 phút, Dừng, Đo lại như bàn 2a; bình nước quá cao không lắp được đầu dò.
- **Đánh giá và nhật ký:** bảng 11 tiêu chí tự đánh giá (không chặn thao tác) và nhật ký thao tác trên màn hình LabQuest.
- **Chuyển hạt:** kéo một bình (có hạt) tới bình khác để đổ 25 g sang; hạt đã ngâm giữ trạng thái ẩm và thời gian ngâm, hạt khô lẫn vào hạt ẩm thành bình hỗn hợp.
- **Sửa trong lượt kiểm:** đậy / mở nút khi bình có đầu dò LabQuest (trước đây không chặn); bridge kiểm thử `window.__t2b`.


## A – Thao tác với hạt

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| A01 | ✅ | Chạy thử | Cho 50 g mỗi bình; đánh giá cùng lượng + đúng 50 g đạt |
| A02 | ✅ | Chạy thử | Khối lượng khác nhau: mục "cùng khối lượng" không đạt |
| A03 | ✅ | Chạy thử | Chỉ một bình có hạt: hai bình còn lại không có mẫu |
| A04 | ✅ | Chạy thử | Hai bình có hạt, bình còn lại không có |
| A05 | ✅ | Chạy thử | Không hạt vẫn đo được; đánh giá báo thiếu mẫu |
| A06 | ✅ | Chạy thử | Hai lần đổ hạt cộng dồn: 50 g |
| A07 | ✅ | Chạy thử | Lấy bớt 25 g, còn 25 g (bấm vào hạt trong bình) |
| A08 | ✅ | Chạy thử | Lấy hết hạt: khối lượng 0 |
| A09 | ✅ | Chạy thử | Thêm hạt vào bình có nước: thời gian ngâm trung bình giảm còn 0,5 giờ |
| A10 | ✅ | Chạy thử | Bình đậy nút: yêu cầu mở nút trước |
| A11 | ✅ | Chạy thử | Cho phép thêm hạt khi đồng hồ đang chạy (phần hạt mới tính từ lúc thêm) |
| A13 | ✅ | Chạy thử | Kéo bình này tới bình kia: chuyển 25 g hạt; hạt đã ngâm mang theo trạng thái ẩm và thời gian ngâm; bình đích đầy thì báo |
| A14 | ✅ | Chạy thử | Đĩa chỉ có 150 g: báo "Đĩa đã hết hạt" |
| A15 | ✅ | Chạy thử | Bình 100 g: báo "đã đầy hạt" |

## B – Rót nước

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| B01 | ✅ | Chạy thử | Rót nước vào bình bất kỳ hợp lệ |
| B02 | ✅ | Chạy thử | Không rót nước: cả ba hạt khô |
| B03 | ✅ | Chạy thử | Rót cả ba: không còn bình hạt khô (đánh giá báo) |
| B04 | ✅ | Chạy thử | Chỉ một bình có nước |
| B05 | ✅ | Chạy thử | Hai bình có nước |
| B06 | ✅ | Chạy thử | 75 ml nước: hạt ẩm, chưa ngập |
| B07 | ✅ | Chạy thử | Ngập một phần được ghi nhận |
| B08 | ✅ | Chạy thử | Ngập toàn bộ hạt |
| B09 | ✅ | Chạy thử | 150 ml = cao hơn mặt hạt khoảng 4 cm: đạt |
| B10 | ✅ | Chạy thử | Dưới 4 cm: tiêu chí "mực nước 4 cm" chưa đạt |
| B11 | ✅ | Chạy thử | Trên 4 cm: báo vượt yêu cầu của quy trình |
| B12 | ✅ | Chạy thử | Hai lần rót cộng dồn: 150 ml |
| B13 | ✅ | Chạy thử | Rót vào bình không có hạt hợp lệ (bình chỉ chứa nước) |
| B14 | ✅ | Chạy thử | Đậy nút hoặc có đầu dò: yêu cầu mở nút / rút đầu dò |
| B15 | ✅ | Chạy thử | Rót thêm nước khi đồng hồ chạy được |
| B16 | ✅ | Chạy thử | Đang gắn đầu dò: yêu cầu rút đầu dò; rót xong có ghi nhật ký đổi điều kiện nếu bình đã có số đo |
| B17 | ✅ | Chạy thử | Bình đầy: báo "đã đầy nước" |

## C – Gạn nước

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| C01 | ✅ | Chạy thử | Gạn hết (2 lần): 0 ml, hạt ẩm |
| C02 | ✅ | Chạy thử | Gạn sớm: hạt "gạn khi chưa ngâm đủ" |
| C03 | ✅ | Chạy thử | Gạn sau 3 giờ: hạt ẩm đã ngâm đủ |
| C04 | ✅ | Chạy thử | Không gạn: vẫn ngập, ngâm 2 giờ |
| C05 | ✅ | Chạy thử | Gạn một phần: còn 75 ml |
| C06 | ✅ | Chạy thử | Gạn cả hai bình: hai bình hạt ẩm |
| C07 | ✅ | Chạy thử | Gạn bình không nước: báo không có nước để gạn |
| C08 | ✅ | Chạy thử | Đậy nút hoặc có đầu dò: yêu cầu mở nút / rút đầu dò |
| C09 | ✅ | Chạy thử | Gạn nhiều lần giảm dần 150 → 75 → 0 |
| C10 | ✅ | Chạy thử | Rót lại: giữ lịch sử ngâm 2 giờ |
| C11 | ✅ | Chạy thử | Gạn ngay: thời gian ngâm 0 |
| C12 | ✅ | Chạy thử | Đang gắn đầu dò: yêu cầu rút đầu dò |

## D – Nút đậy bình

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| D01 | ✅ | Chạy thử | Đậy bình 1 |
| D02 | ✅ | Chạy thử | Đậy cả ba |
| D03 | ✅ | Chạy thử | Không đậy: ba bình hở |
| D04 | ✅ | Chạy thử | Một kín, hai hở |
| D05 | ✅ | Chạy thử | Hai kín, một hở |
| D06 | ✅ | Chạy thử | Đậy trước: phải mở nút mới thêm hạt / nước |
| D07 | ✅ | Chạy thử | Đậy / mở nút khi đang ngâm được |
| D08 | ✅ | Chạy thử | Mở lại sau khi đậy |
| D09 | ✅ | Chạy thử | Bình có đầu dò: yêu cầu rút đầu dò trước khi mở / đậy nút |

## E – Đồng hồ và thời gian ngâm

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| E01 | ✅ | Chạy thử | 02:00:00 |
| E02 | ✅ | Chạy thử | Đặt 1 giờ: chạy hết, ngâm 1 giờ, đánh giá theo thực tế |
| E03 | ✅ | Chạy thử | Cho đặt trên 2 giờ: 10800 giây |
| E04 | ✅ | Chạy thử | Mặc định 01:00:00 (như TN a) |
| E05 | ✅ | Chạy thử | Đặt nhưng chưa bắt đầu: không đếm |
| E06 | ✅ | Chạy thử | Chạy trước khi rót: ngâm 0 |
| E07 | ✅ | Chạy thử | Rót trước, đồng hồ chạy sau: ngâm tính từ lúc chạm nước (thời gian chỉ trôi khi đồng hồ chạy) |
| E08 | ✅ | Chạy thử | Ngâm riêng từng bình: 0 / 2,0 / 1,5 giờ |
| E09 | ✅ | Chạy thử | Tạm dừng đồng hồ |
| E10 | ✅ | Chạy thử | Tiếp tục |
| E11 | ✅ | Chạy thử | Đặt lại bộ đếm, hạt giữ nguyên trạng thái (ngâm 0,5 giờ) |
| E12 | ✅ | Chạy thử | Làm nhanh / tua: ngâm tăng theo đồng hồ |
| E13 | ✅ | Chạy thử | Tua khi chưa rót nước: thời gian trôi, ngâm không tăng |
| E14 | ✅ | Chạy thử | Bấm START nhiều lần: một tiến trình duy nhất |
| E15 | ✅ | Chạy thử | Gạn khi đồng hồ chưa hết: dừng tính ngâm (0,5 giờ) |
| E16 | ✅ | Chạy thử | Hết giờ chưa gạn: hạt vẫn ngập; chạy lại đồng hồ thì ngâm tiếp (3 giờ) |
| E17 | ✅ | Chạy thử | Đo khi chưa đủ 2 giờ: cho phép, đánh giá báo ngâm chưa đủ |

## F – Lắp đặt đầu dò

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| F01 | ✅ | Chạy thử | Ba đầu dò vào ba bình |
| F02 | ✅ | Chạy thử | Một đầu dò |
| F03 | ✅ | Chạy thử | Hai đầu dò |
| F04 | ✅ | Chạy thử | Không đầu dò: không cho đo |
| F05 | ✅ | Chạy thử | Đầu dò khác số thứ tự: dữ liệu theo bình thực tế |
| F06 | ✅ | Chạy thử | Hai đầu dò cùng miệng bình: không cho |
| F08 | ✅ | Theo mã | Thả sai vị trí: đầu dò về chỗ nghỉ (giống TN a) |
| F09 | ✅ | Chạy thử | Bình không hạt vẫn đo được |
| F10 | ✅ | Chạy thử | Bình chỉ có nước (vừa phải) gắn được |
| F11 | ✅ | Chạy thử | Nước quá cao (khoảng khí < 50 ml): từ chối gắn |
| F12 | ✅ | Chạy thử | Tháo trước khi đo |
| F13 | ✅ | Chạy thử | Tháo trong khi đo: kênh không còn dữ liệu mới |
| F14 | ✅ | Chạy thử | Gắn lại: kênh có dữ liệu lại nếu đầu dò đang bật |
| F15 | ✅ | Chạy thử | Hoán đổi đầu dò |
| F16 | ✅ | Chạy thử | Tháo sau khi đo: giữ nguyên dữ liệu |
| F17 | ✅ | Theo mã | Thả ngoài vùng lắp: đầu dò về chỗ nghỉ (giống TN a) |

## G – Nguồn điện và kết nối LabQuest

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| G01 | ✅ | Chạy thử | Bật cả ba |
| G02 | ✅ | Chạy thử | Bật một |
| G03 | ✅ | Chạy thử | Bật hai |
| G04 | ✅ | Chạy thử | Không bật đầu dò: báo chưa có đầu dò vừa gắn vừa bật nguồn |
| G05 | ✅ | Chạy thử | Kết nối cả ba |
| G06 | ✅ | Chạy thử | Một kênh |
| G07 | ✅ | Chạy thử | Hai kênh |
| G08 | ✅ | Chạy thử | Nút "Bật nguồn & kết nối" tự bật mọi đầu dò đang gắn |
| G09 | ✅ | Chạy thử | Tắt đầu dò: mất kênh |
| G10 | ✅ | Chạy thử | Tắt khi đo: kênh gián đoạn |
| G12 | ✅ | Chạy thử | Đo khi chưa làm nóng: chạy kèm cảnh báo |

## H – Thu thập dữ liệu CO₂

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| H01 | ✅ | Chạy thử | 5 phút = 300 giây |
| H02 | ✅ | Chạy thử | 3 phút: đo được, đánh giá chưa đủ |
| H03 | ✅ | Chạy thử | Giới hạn tối đa 5 phút |
| H04 | ✅ | Chạy thử | Ba kênh đồng thời, mỗi kênh 5 phút |
| H05 | ✅ | Chạy thử | Một đầu dò: một kênh |
| H06 | ✅ | Chạy thử | Hai đầu dò: hai kênh |
| H07 | ✅ | Chạy thử | Không đầu dò hợp lệ: không đo |
| H08 | ✅ | Chạy thử | Đầu dò ngoài bình: không có dữ liệu |
| H09 | ✅ | Chạy thử | Đo trước khi ngâm: ba bình hạt khô |
| H10 | ✅ | Chạy thử | Đo khi đang ngâm (đồng hồ chạy) |
| H11 | ✅ | Chạy thử | Đo sau ngâm chưa gạn: ba bình ngập nước |
| H12 | ✅ | Chạy thử | Quy trình chuẩn: khô 491 · ngâm rồi gạn 1245 · ngập nước 704 ppm sau 5 phút |
| H13 | ✅ | Chạy thử | Dừng trước 5 phút giữ dữ liệu đã thu |
| H14 | ✅ | Chạy thử | Đo đủ 5 phút tự kết thúc |
| H15 | ✅ | Chạy thử | Bấm đo sau khi xong: không chạy, yêu cầu Đo lại |
| H16 | ✅ | Chạy thử | Như F13: kênh không có dữ liệu mới khi tháo đầu dò |
| H18 | ✅ | Chạy thử | Rót / gạn khi đang đo: phải rút đầu dò; đổi điều kiện bình đã đo được ghi nhật ký |
| H19 | ✅ | Chạy thử | Đồ thị cập nhật theo dữ liệu thu thập |
| H20 | ✅ | Chạy thử | Bảng số liệu / phiếu theo từng phút |
| H21 | ✅ | Chạy thử | Khoá chỉnh thời lượng khi đang đo |
| H22 | ✅ | Chạy thử | Đo lại: xoá dữ liệu, giữ nguyên trạng thái hạt |

## S – Kịch bản tổng hợp

| Mã | Kết quả | Cách kiểm | Nội dung kiểm / ghi chú |
|---|---|---|---|
| S01 | ✅ | Chạy thử | Sáu cách hoán đổi K–Ẩ–N đều đủ điều kiện |
| S02 | ✅ | Chạy thử | Ba bình hạt khô |
| S03 | ✅ | Chạy thử | Ba bình hạt ẩm |
| S04 | ✅ | Chạy thử | Ba bình ngập nước |
| S05 | ✅ | Chạy thử | Một khô, hai ẩm |
| S06 | ✅ | Chạy thử | Một khô, hai ngập |
| S07 | ✅ | Chạy thử | Hai khô, một ẩm |
| S08 | ✅ | Chạy thử | Một bình không hạt |
| S09 | ✅ | Chạy thử | Không mẫu vật |
| S10 | ✅ | Chạy thử | Một bình nhiều hạt hơn: không cùng khối lượng |
| S11 | ✅ | Chạy thử | Ba bình khác lượng |
| S12 | ✅ | Chạy thử | Cùng 25 g (<50 g): cùng lượng đạt, đúng 50 g không đạt, vẫn so sánh được |
| S13 | ✅ | Chạy thử | Thêm hạt khô vào bình hạt ẩm: thành hỗn hợp hạt ẩm lẫn hạt khô |
| S14 | ✅ | Chạy thử | Chuyển hạt ngập nước sang bình hạt khô: bình đích thành hỗn hợp hạt ẩm lẫn hạt khô |
| S15 | ✅ | Chạy thử | Ngâm 2 giờ và 1 giờ không tương đương |
| S16 | ✅ | Chạy thử | Hai bình ngâm dưới 2 giờ: chưa đạt |
| S17 | ✅ | Chạy thử | Ngâm trên 2 giờ: ghi nhận 3 giờ |
| S18 | ✅ | Chạy thử | Gạn ngay sau khi rót |
| S19 | ✅ | Chạy thử | Ngâm 1 giờ, gạn, chờ thêm 1 giờ: ngâm vẫn 1 giờ |
| S22 | ✅ | Chạy thử | Ngâm, gạn, ngâm lại: cộng dồn 2,5 giờ |
| S23 | ✅ | Chạy thử | Ba bình đều gắn đầu dò (kín) |
| S25 | ✅ | Chạy thử | Chỉ đo một bình |
| S26 | ✅ | Chạy thử | Chỉ đo hai bình |
| S27 | ✅ | Chạy thử | Không có đầu dò trong bình: không cho đo |
| S28 | ✅ | Chạy thử | Như F13 |
| S29 | ✅ | Chạy thử | Dừng sau 3 phút: có dữ liệu, chưa đủ 5 phút |
| S30 | ✅ | Chạy thử | Đo lại không đổi mẫu: trạng thái hạt giữ nguyên |
| S31 | ✅ | Theo mã | Như C12 / H18: phải rút đầu dò rồi mới gạn; điều kiện đổi được ghi nhật ký |
| S32 | ✅ | Theo mã | Như B16 / H18 |
| S33 | ✅ | Chạy thử | Hoán đổi đầu dò giữa chừng: nguồn dữ liệu cập nhật theo bình |
