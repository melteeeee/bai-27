# Đối chiếu bàn 2a (thuc-hanh-tu-do.html) với kịch bản tương tác tự do (136 mục)

Nguồn: tài liệu đặc tả TN a của ChatGPT (link đầu tiên), điều chỉnh theo bản chỉnh số lượng dụng cụ (link thứ hai: chỉ 1 chụp che sáng).

Ngày kiểm: 2026-12-08. Cách kiểm: **Chạy thử** = bộ kiểm thử tự động `kiem-thu-2a.js` điều khiển bàn 2a trong trình duyệt và đọc lại trạng thái; **Theo mã** = đọc mã, chưa chạy thử.

Ký hiệu: ✅ đạt · 🟡 đạt một phần · ➖ khác thiết kế (chủ ý).

Đã loại khỏi bảng 12 mục chưa có (B05, C05, E11, E13–E16, G21, H03, H04, H09, H10) – không đưa vào phạm vi thao tác của bàn 2a.

## Tổng hợp

| Nhóm | Số mục | ✅ | 🟡 | ➖ |
|---|---|---|---|---|
| A – Thao tác với hạt | 14 | 11 | 3 | 0 |
| B – Che sáng | 11 | 9 | 1 | 1 |
| C – Đèn LED | 15 | 10 | 5 | 0 |
| D – Lắp đầu dò | 15 | 13 | 2 | 0 |
| E – Nguồn và kết nối | 12 | 11 | 1 | 0 |
| F – Đồng hồ và thời gian | 17 | 14 | 3 | 0 |
| G – Thu thập dữ liệu | 21 | 15 | 6 | 0 |
| H – Kết quả và kết luận | 9 | 4 | 5 | 0 |
| S – Kịch bản tổng hợp | 22 | 15 | 6 | 1 |
| **Tổng** | **136** | **102** | **32** | **2** |

Số mục có chạy thử: 131/136. Số mục chỉ xem mã: 5/136.

Chưa kiểm: thao tác kéo thả bằng chuột thật cho từng mục (bộ kiểm thử gọi hàm của bàn, không giả lập chuột), mobile/tablet.

## Đã sửa trong lượt kiểm này

- Đèn kéo sang được phía bình 1 (trước đây chỉ trượt ra xa bình 2); giờ chiếu và chùm sáng theo đúng bình đang được chiếu.
- Đồng hồ 2 giờ cho bắt đầu khi chưa bật đèn hoặc khi đặt ngắn hơn 2 giờ (chỉ cảnh báo, không chặn).
- LabQuest không cho đo khi chưa có đầu dò nào vừa gắn vào bình vừa bật nguồn.


## A – Thao tác với hạt

| Mã | Kịch bản | Kết quả | Cách kiểm | Ghi chú |
|---|---|---|---|---|
| A01 | Cho cùng lượng hạt vào hai bình | ✅ | Chạy thử | Mục "cùng lượng hạt" đạt |
| A02 | Bình 1 nhiều hạt hơn bình 2 | ✅ | Chạy thử | CO₂ sau 1 phút: 591 so với 525 ppm; đánh giá báo lệch lượng hạt |
| A03 | Bình 2 nhiều hạt hơn bình 1 | ✅ | Chạy thử | 528 so với 587 ppm |
| A04 | Chỉ cho hạt vào bình 1 | ✅ | Chạy thử | 528 so với 417 ppm (bình trống gần như không đổi) |
| A05 | Chỉ cho hạt vào bình 2 | ✅ | Chạy thử | 420 so với 525 ppm |
| A06 | Không cho hạt vào cả hai bình | ✅ | Chạy thử | 420 và 417 ppm, đánh giá báo thiếu mẫu |
| A07 | Cho thêm hạt sau khi đã che sáng | ✅ | Chạy thử | Bình chưa che nhận thêm hạt; bình đang bị che bị chặn đúng |
| A08 | Cho thêm hạt sau khi gắn đầu dò | 🟡 | Chạy thử | Vẫn cho thêm hạt khi đầu dò đang gắn, chưa yêu cầu tháo đầu dò trước |
| A09 | Lấy bớt / thêm hạt trong thời gian xử lý | 🟡 | Chạy thử | Nhíp thêm hạt được lúc đang đếm giờ (kèm cảnh báo hở nút); bấm vào bình bị chặn khi đang đếm |
| A10 | Lấy bớt hạt trong thời gian đo | 🟡 | Chạy thử | Cho phép và ghi nhật ký; chưa cảnh báo mất kín khí, chưa đánh dấu dữ liệu |
| A11 | Cho hạt vượt dung tích bình | ✅ | Chạy thử | Dừng ở 8/8, báo "đã đủ hạt" |
| A12 | Thêm hạt nhiều lần | ✅ | Chạy thử | 4/4 → 6/6 → 8/8, tổng khối lượng cập nhật |
| A13 | Lấy toàn bộ hạt ra khỏi bình | ✅ | Chạy thử | CO₂ gần như không đổi (420 và 417 ppm) |
| A14 | Chuyển hạt từ bình 1 sang bình 2 | ✅ | Chạy thử | 4/2 → 3/3 |

## B – Che sáng

| Mã | Kịch bản | Kết quả | Cách kiểm | Ghi chú |
|---|---|---|---|---|
| B01 | Che sáng bình 1 | ✅ | Chạy thử |  |
| B02 | Che sáng bình 2 | ✅ | Chạy thử |  |
| B03 | Không che sáng bình nào | ✅ | Chạy thử | Đánh giá báo thiếu nhóm che sáng |
| B04 | Che sáng cả hai bình | ➖ | Chạy thử | Khác thiết kế: chỉ có 1 chụp (theo bản chỉnh của tài liệu thứ hai). Đặt sang bình 2 thì bình 1 hết che |
| B06 | Tháo tấm che khỏi bình 1 | ✅ | Chạy thử |  |
| B07 | Tháo tấm che trong 2 giờ xử lý | ✅ | Chạy thử | Cho phép; giờ chiếu ghi nhận theo thực tế |
| B08 | Tháo tấm che trong 5 phút đo | 🟡 | Chạy thử | Cho phép, đo vẫn chạy; chưa cảnh báo điều kiện đo thay đổi |
| B09 | Che sáng sau khi đã bật đèn | ✅ | Chạy thử | Giờ chiếu dừng tăng (0,68 → 0,68 giờ) |
| B10 | Di chuyển tấm che từ bình 1 sang bình 2 | ✅ | Chạy thử |  |
| B11 | Che sáng bình đang được chiếu đèn | ✅ | Chạy thử | Cảnh báo "ánh sáng bị chụp chắn lại", giờ chiếu không tăng |
| B12 | Thả tấm che sai vị trí | ✅ | Theo mã | Chụp trở về bàn nếu thả ngoài vùng; chưa chạy thử bằng chuột thật |

## C – Đèn LED

| Mã | Kịch bản | Kết quả | Cách kiểm | Ghi chú |
|---|---|---|---|---|
| C01 | Bật đèn chiếu bình 2 | ✅ | Chạy thử | Giờ chiếu bình 2 tăng |
| C02 | Không bật đèn | ✅ | Chạy thử | Giờ chiếu bằng 0 |
| C03 | Bật đèn chiếu bình 1 | ✅ | Chạy thử | Đã sửa trong lượt này: đèn kéo được sang bình 1, giờ chiếu tính cho bình 1 |
| C04 | Chiếu sáng cả hai bình | 🟡 | Chạy thử | Một chùm sáng, mỗi lúc chỉ chiếu một bình |
| C06 | Bật đèn trước khi cho hạt vào bình | ✅ | Chạy thử | Bật được, có cảnh báo chưa có mẫu |
| C07 | Bật đèn trước khi gắn đầu dò | ✅ | Chạy thử |  |
| C08 | Tắt đèn trước khi đủ 2 giờ | ✅ | Chạy thử | Mục "chiếu đèn đủ 2 giờ" không đạt, ghi rõ số giờ thực tế |
| C09 | Bật lại đèn sau khi đã tắt | ✅ | Chạy thử | Giờ chiếu cộng dồn tiếp |
| C10 | Bật, tắt đèn nhiều lần | ✅ | Chạy thử | Giờ chiếu cộng dồn các khoảng (0,46 → 0,91 → 1,36) |
| C11 | Chiếu sáng quá 2 giờ | ✅ | Chạy thử | Ghi 3,68 giờ khi đồng hồ chỉ 2 giờ |
| C12 | Bật đèn khi đang đo CO₂ | 🟡 | Chạy thử | Cho phép, ghi nhật ký; đánh giá chưa đánh dấu điều kiện đổi giữa phép đo |
| C13 | Tắt đèn khi đang đo CO₂ | 🟡 | Chạy thử | Như C12 |
| C14 | Di chuyển đèn gần bình | 🟡 | Chạy thử | Kéo được; độ sáng chỉ đổi ở hình ảnh, chưa đưa vào tính hô hấp (đúng giả định đèn nguội) |
| C15 | Di chuyển đèn xa bình | 🟡 | Chạy thử | Như C14 |
| C16 | Bật đèn chiếu vào bình đã che sáng | ✅ | Chạy thử | Giờ chiếu không tăng |

## D – Lắp đầu dò

| Mã | Kịch bản | Kết quả | Cách kiểm | Ghi chú |
|---|---|---|---|---|
| D01 | Gắn mỗi đầu dò vào một bình | ✅ | Chạy thử |  |
| D02 | Chỉ gắn đầu dò vào bình 1 | ✅ | Chạy thử | Chỉ có kênh bình 1 |
| D03 | Chỉ gắn đầu dò vào bình 2 | ✅ | Chạy thử | Chỉ có kênh bình 2 |
| D04 | Không gắn đầu dò vào bình nào | 🟡 | Chạy thử | Chặn đo và báo; chưa mô phỏng đo không khí xung quanh |
| D05 | Gắn đầu dò 1 vào bình 2 | ✅ | Chạy thử | Dữ liệu theo bình, không theo số đầu dò |
| D06 | Gắn đầu dò 2 vào bình 1 | ✅ | Chạy thử | Như D05 |
| D07 | Gắn hai đầu dò vào cùng một miệng bình | ✅ | Chạy thử | Bị chặn: "Bình 1 đã có đầu dò" |
| D08 | Gắn đầu dò không đúng vị trí | ✅ | Theo mã | Thả ngoài miệng bình thì đầu dò về chỗ nghỉ, chưa gắn; chưa thử bằng chuột thật |
| D09 | Tháo đầu dò trước khi đo | ✅ | Chạy thử | Không cho đo khi chưa có đầu dò vừa gắn vừa bật (đã vá trong lượt này) |
| D10 | Tháo đầu dò trong khi đo | ✅ | Chạy thử | Kênh của bình đó chuyển thành không có dữ liệu |
| D11 | Gắn lại đầu dò trong khi đo | ✅ | Chạy thử | Kênh có lại dữ liệu |
| D12 | Đổi vị trí hai đầu dò | ✅ | Chạy thử |  |
| D13 | Gắn đầu dò vào bình không có hạt | ✅ | Chạy thử | CO₂ gần như phẳng |
| D14 | Gắn đầu dò trước khi cho hạt | 🟡 | Chạy thử | Vẫn cho thêm hạt, không bắt tháo đầu dò (như A08) |
| D15 | Tháo đầu dò sau khi đo xong | ✅ | Chạy thử | Số liệu đã ghi giữ nguyên |

## E – Nguồn và kết nối

| Mã | Kịch bản | Kết quả | Cách kiểm | Ghi chú |
|---|---|---|---|---|
| E01 | Bật cả hai đầu dò | ✅ | Chạy thử |  |
| E02 | Chỉ bật đầu dò 1 | ✅ | Chạy thử |  |
| E03 | Chỉ bật đầu dò 2 | ✅ | Chạy thử |  |
| E04 | Không bật đầu dò nào | ✅ | Chạy thử | LabQuest báo chưa có đầu dò bật nguồn |
| E05 | Kết nối cả hai đầu dò | ✅ | Chạy thử | Hai kênh dữ liệu |
| E06 | Chỉ kết nối đầu dò 1 | ✅ | Chạy thử | Một kênh |
| E07 | Chỉ kết nối đầu dò 2 | ✅ | Chạy thử | Một kênh (xem D03) |
| E08 | Kết nối đầu dò chưa bật nguồn | 🟡 | Chạy thử | Nút "Bật nguồn và kết nối" trên LabQuest bật luôn nguồn đầu dò, không từ chối |
| E09 | Tắt đầu dò đã kết nối | ✅ | Chạy thử | Mất kênh tương ứng |
| E10 | Tắt đầu dò trong khi đo | ✅ | Chạy thử | Kênh bị gián đoạn |
| E12 | Kết nối lại đầu dò | ✅ | Chạy thử | Bật lại thì làm nóng lại từ đầu |
| E17 | Đo ngay khi cảm biến chưa ổn định | ✅ | Chạy thử | Cho đo kèm cảnh báo, đánh giá thêm mục chờ làm nóng |

## F – Đồng hồ và thời gian

| Mã | Kịch bản | Kết quả | Cách kiểm | Ghi chú |
|---|---|---|---|---|
| F01 | Đặt đúng 2 giờ | ✅ | Chạy thử | 02:00:00 |
| F02 | Đặt ít hơn 2 giờ | ✅ | Chạy thử | Đã sửa trong lượt này: cho đặt, báo thiếu giờ |
| F03 | Đặt nhiều hơn 2 giờ | ✅ | Chạy thử | 10800 giây |
| F04 | Không đặt đồng hồ | 🟡 | Chạy thử | Đồng hồ luôn có giá trị mặc định 1 giờ, không có trạng thái "chưa đặt" |
| F05 | Đặt đồng hồ nhưng không bắt đầu | ✅ | Chạy thử | Giờ không chạy |
| F06 | Bắt đầu đồng hồ khi đèn chưa bật | ✅ | Chạy thử | Đã sửa trong lượt này: giờ trôi, giờ chiếu = 0, hạt vẫn hô hấp |
| F07 | Bật đèn trước khi bắt đầu đồng hồ | ✅ | Chạy thử | Giờ chiếu thực tế có thể dài hơn đồng hồ |
| F08 | Tạm dừng đồng hồ | ✅ | Chạy thử | Đứng ở 0,565 giờ |
| F09 | Tiếp tục đồng hồ | ✅ | Chạy thử |  |
| F10 | Đặt lại đồng hồ khi đang chạy | ✅ | Chạy thử | Về 0 |
| F11 | Nhấn Làm nhanh khi đang chiếu đèn | ✅ | Chạy thử |  |
| F12 | Nhấn Làm nhanh khi chưa bật đèn | ✅ | Chạy thử | Như F06 |
| F13 | Nhấn Làm nhanh nhiều lần | ✅ | Chạy thử | Không nhân đôi, giờ chỉ tăng theo thời gian trôi |
| F14 | Đo CO₂ khi chưa đủ 2 giờ | ✅ | Chạy thử | Cho đo, đánh giá "chưa đủ 2 giờ" |
| F15 | Chờ đủ 2 giờ nhưng không đo | ✅ | Chạy thử | Giờ hạt ở trong bình vẫn tăng |
| F16 | Chỉnh thời gian về 0 | 🟡 | Chạy thử | Hệ thống không nhận giá trị 0 (spec muốn đồng hồ kết thúc ngay) |
| F17 | Nhập thời gian âm hoặc không hợp lệ | 🟡 | Chạy thử | Chỉnh bằng nút ▲▼ nên không nhập âm được, nhưng bấm lùi quá 0 thì quay vòng thành 59 thay vì báo lỗi |

## G – Thu thập dữ liệu

| Mã | Kịch bản | Kết quả | Cách kiểm | Ghi chú |
|---|---|---|---|---|
| G01 | Đặt thời gian đo 5 phút | ✅ | Chạy thử | 300 giây |
| G02 | Đặt thời gian đo dưới 5 phút | ✅ | Chạy thử | 1–4 phút, đánh giá báo chưa đủ 5 phút |
| G03 | Đặt thời gian đo trên 5 phút | 🟡 | Chạy thử | Tối đa 5 phút |
| G04 | Collect khi hai đầu dò đã kết nối | ✅ | Chạy thử | Ghi đồng thời hai kênh |
| G05 | Collect khi chỉ kết nối một đầu dò | ✅ | Chạy thử | Một kênh |
| G06 | Collect khi chưa kết nối đầu dò nào | ✅ | Chạy thử | Báo chưa có đầu dò |
| G07 | Collect khi đầu dò chưa gắn vào bình | 🟡 | Chạy thử | Chặn và báo; chưa đo không khí ngoài |
| G08 | Collect ngay khi vừa chuẩn bị mẫu | ✅ | Chạy thử | Cho đo, đánh giá chưa đủ giờ chiếu |
| G09 | Collect khi đang chiếu đèn chưa đủ 2 giờ | ✅ | Chạy thử | Cho đo song song với đếm giờ |
| G10 | Collect sau khi đủ 2 giờ | ✅ | Chạy thử | 6/7 điều kiện (mục còn lại là cảnh báo làm nóng) |
| G11 | Nhấn Stop trước khi đủ 5 phút | ✅ | Chạy thử | Dừng ở 180 giây, giữ 3 phút số liệu (nút Dừng làm trong lượt trước) |
| G12 | Đo đủ 5 phút | ✅ | Chạy thử | Tự kết thúc, trạng thái "ĐÃ ĐO ĐỦ 5 PHÚT" |
| G13 | Collect lần nữa sau khi đo xong | 🟡 | Chạy thử | Không tự đo mới, phải bấm Đo lại |
| G14 | Tháo đầu dò khi đang đo | ✅ | Chạy thử |  |
| G15 | Bật hoặc tắt đèn khi đang đo | 🟡 | Chạy thử | Cho phép, chỉ ghi nhật ký |
| G16 | Thêm hoặc bớt hạt khi đang đo | 🟡 | Chạy thử | Cho phép, đo vẫn chạy, chưa cảnh báo mất kín khí |
| G17 | Xem đồ thị trong khi đo | ✅ | Chạy thử | Đồ thị cập nhật theo mẫu 2 giây |
| G18 | Xem bảng số liệu trong khi đo | ✅ | Chạy thử | Phiếu số 3 mở sau mỗi phút; có tải CSV |
| G19 | Đổi thời lượng đo khi đang Collect | ✅ | Chạy thử | Bị khoá khi đã bắt đầu đo |
| G20 | Xóa dữ liệu sau khi đo | 🟡 | Chạy thử | Nút Đo lại xoá ngay, không hỏi xác nhận |
| G22 | Nhấn Collect nhiều lần liên tiếp | ✅ | Chạy thử | Chỉ bật/tắt một tiến trình, không chồng |

## H – Kết quả và kết luận

| Mã | Kịch bản | Kết quả | Cách kiểm | Ghi chú |
|---|---|---|---|---|
| H01 | Xem đồ thị hai bình | ✅ | Chạy thử | Hai đường |
| H02 | Xem bảng số liệu | ✅ | Chạy thử | Phiếu số 3 có bảng từng phút theo bình |
| H05 | So sánh nồng độ CO₂ cuối cùng | 🟡 | Theo mã | Phiếu có ΔCO₂ từng bình, chưa hiện độ chênh giữa hai bình |
| H06 | So sánh tốc độ tăng CO₂ | 🟡 | Theo mã | ΔCO₂ theo 5 phút, chưa tính độ dốc |
| H07 | Xem kết quả khi chưa đo | 🟡 | Chạy thử | Bảng đánh giá ẩn, phiếu trống; chưa có thông báo "chưa có dữ liệu" |
| H08 | Xem kết quả khi chỉ đo một bình | ✅ | Chạy thử | Hiện dữ liệu có, đánh giá nêu thiếu bình còn lại |
| H11 | Kết luận khi điều kiện không kiểm soát | 🟡 | Chạy thử | Bảng đánh giá nêu điều kiện chưa đạt, chưa cảnh báo ngay tại ô Kết luận |
| H12 | Làm lại thí nghiệm | ✅ | Chạy thử | Bàn về trạng thái ban đầu |
| H13 | Thực hiện thêm lần đo | 🟡 | Chạy thử | Làm được bằng Đo lại, nhưng lần cũ bị xoá |

## S – Kịch bản tổng hợp

| Mã | Kịch bản | Kết quả | Cách kiểm | Ghi chú |
|---|---|---|---|---|
| S01 | Cùng lượng hạt, một sáng một tối, đo đồng thời | ✅ | Chạy thử | Luồng chuẩn: đạt 7/7 điều kiện khi đầu dò đã làm nóng đủ 3 phút (6/7 nếu đo ngay, có cảnh báo làm nóng) |
| S02 | Đảo vị trí bình sáng và bình tối | ✅ | Chạy thử | Che bình 2, đèn chiếu bình 1: đạt 5/7 điều kiện |
| S03 | Hai bình đều được chiếu sáng | 🟡 | Chạy thử | Không che, bật đèn: đánh giá báo thiếu nhóm tối; chùm đèn chỉ chiếu một bình |
| S04 | Hai bình đều được che sáng | ➖ | Chạy thử | Khác thiết kế: chỉ 1 chụp |
| S05 | Hai bình không che, không bật đèn | ✅ | Chạy thử | Đánh giá báo thiếu nhóm che sáng |
| S06 | Bình 1 nhiều hạt hơn bình 2 | ✅ | Chạy thử | Như A02 |
| S07 | Bình 2 nhiều hạt hơn bình 1 | ✅ | Chạy thử | Như A03 |
| S08 | Một bình có hạt, một bình không có hạt | ✅ | Chạy thử | 636 so với 419 ppm sau 2 phút |
| S09 | Hai bình đều không có hạt | ✅ | Chạy thử | Như A06 |
| S10 | Bình 1 đo ngay, bình 2 đo sau 2 giờ đóng kín | 🟡 | Chạy thử | Gắn và đo từng đầu dò riêng được; chưa mô phỏng CO₂ ban đầu cao do đóng kín 2 giờ |
| S11 | Chiếu sáng bình 2 chỉ trong 1 giờ | ✅ | Chạy thử | Mục 2 giờ không đạt, nêu số giờ thực |
| S12 | Chiếu sáng ngắt quãng | ✅ | Chạy thử | Cộng dồn các khoảng |
| S13 | Một bình kín, một bình hở | 🟡 | Theo mã | Hở nút có cảnh báo CO₂ thoát; chưa kiểm số CO₂ có giảm theo không |
| S14 | Hai đầu dò đều đặt ngoài bình | 🟡 | Chạy thử | Như D04 |
| S15 | Chỉ một đầu dò được kết nối | ✅ | Chạy thử | Một chuỗi dữ liệu, đánh giá nêu thiếu bình |
| S16 | Đo trước khi chiếu đèn | ✅ | Chạy thử | Có dữ liệu, đánh giá chưa đủ giờ chiếu |
| S17 | Đo trước và sau khi chiếu đèn ở cả hai bình | 🟡 | Chạy thử | Chạy được, nhưng Đo lại xoá lần trước nên không đối chiếu được |
| S18 | Tháo một đầu dò giữa quá trình đo | ✅ | Chạy thử | Như D10 |
| S19 | Đo đồng thời nhưng dừng sau 3 phút | ✅ | Chạy thử | 3 phút số liệu, đánh giá chưa hoàn thành |
| S20 | Đo lại sau khi đã hoàn thành lần đầu | 🟡 | Chạy thử | Đo lại bắt đầu lại từ 420 ppm, chưa mô phỏng CO₂ tích tụ |
| S21 | Tắt đèn sau 2 giờ rồi mới đo | ✅ | Chạy thử |  |
| S22 | Tiếp tục bật đèn trong 5 phút đo | ✅ | Chạy thử |  |
