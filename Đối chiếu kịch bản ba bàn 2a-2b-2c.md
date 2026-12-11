# Đối chiếu kịch bản tương tác tự do – ba bàn 2a, 2b, 2c

Tài liệu gộp ba bản đối chiếu theo từng bàn. Số mục trong phạm vi kiểm: **402**.

| Bàn | Nội dung | Số mục | Chi tiết |
|---|---|---:|---|
| 2a | Ánh sáng | 136 | [Xem bàn 2a](#đối-chiếu-bàn-2a-thuc-hanh-tu-dohtml-với-kịch-bản-tương-tác-tự-do-136-mục) |
| 2b | Độ ẩm | 147 | [Xem bàn 2b](#đối-chiếu-bàn-2b-thuc-hanh-tu-dohtml-với-kịch-bản-tương-tác-tự-do-147-mục) |
| 2c | Nồng độ CO₂ | 119 | [Xem bàn 2c](#đối-chiếu-bàn-2c-thuc-hanh-tu-dohtml-với-kịch-bản-tương-tác-tự-do-119-mục) |

---

## Đối chiếu bàn 2a (thuc-hanh-tu-do.html) với kịch bản tương tác tự do (136 mục)

Nguồn: tài liệu đặc tả TN a của ChatGPT (link đầu tiên), điều chỉnh theo bản chỉnh số lượng dụng cụ (link thứ hai: chỉ 1 chụp che sáng).

Ngày kiểm: 2026-12-08. Cách kiểm: **Chạy thử** = bộ kiểm thử tự động `kiem-thu-2a.js` điều khiển bàn 2a trong trình duyệt và đọc lại trạng thái; **Theo mã** = đọc mã, chưa chạy thử.

Ký hiệu: ✅ đạt · 🟡 đạt một phần · ➖ khác thiết kế (chủ ý).

Đã loại khỏi bảng 12 mục chưa có (B05, C05, E11, E13–E16, G21, H03, H04, H09, H10) – không đưa vào phạm vi thao tác của bàn 2a.

### Tổng hợp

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

### Đã sửa trong lượt kiểm này

- Đèn kéo sang được phía bình 1 (trước đây chỉ trượt ra xa bình 2); giờ chiếu và chùm sáng theo đúng bình đang được chiếu.
- Đồng hồ 2 giờ cho bắt đầu khi chưa bật đèn hoặc khi đặt ngắn hơn 2 giờ (chỉ cảnh báo, không chặn).
- LabQuest không cho đo khi chưa có đầu dò nào vừa gắn vào bình vừa bật nguồn.


### A – Thao tác với hạt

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

### B – Che sáng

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

### C – Đèn LED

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

### D – Lắp đầu dò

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

### E – Nguồn và kết nối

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

### F – Đồng hồ và thời gian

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

### G – Thu thập dữ liệu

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

### H – Kết quả và kết luận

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

### S – Kịch bản tổng hợp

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

---

## Đối chiếu bàn 2b (thuc-hanh-tu-do.html) với kịch bản tương tác tự do (147 mục)

Nguồn: tài liệu đặc tả TN b của ChatGPT (link thứ ba). Đã loại khỏi bảng 10 mục không đưa vào phạm vi thao tác của bàn 2b (A12, D10, E18, F07, G11, H17, H23, S20, S21, S24). Các chức năng Bluetooth độc lập, bật / tắt nguồn LabQuest, đo CO₂ ngoài bình và lưu nhiều lần đo riêng nằm ngoài phạm vi theo chính đặc tả.

Ngày kiểm: 2026-12-09. Cách kiểm: **Chạy thử** = bộ kiểm thử tự động `kiem-thu-2b.js` điều khiển bàn 2b trong trình duyệt rồi đọc lại trạng thái; **Theo mã** = đọc mã, không có kịch bản chạy riêng.

Tất cả các mục còn lại trong bảng đều ✅ đạt.

### Tổng hợp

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

### Đã làm trong bốn giai đoạn

- **Hạt, nước, gạn, nút:** đổ hạt từng 25 g (tối đa 100 g/bình, đĩa 150 g), rót / gạn từng 75 ml (cốc 450 ml, tối đa 200 ml tuỳ lượng hạt), bấm vào hạt để lấy bớt. Trạng thái hạt (khô, ẩm lẫn khô, ngập một phần, ngập, ngâm đủ rồi gạn) tính theo khối lượng, lượng nước và thời gian ngâm thật của từng bình.
- **Đồng hồ:** một đồng hồ chung, mặc định 1 giờ, chỉnh / chạy / tạm dừng / đặt lại tự do; thời gian ngâm cộng riêng cho bình có hạt và có nước.
- **Đầu dò và LabQuest:** 1–3 đầu dò, bật nguồn riêng, đo 1–5 phút, Dừng, Đo lại như bàn 2a; bình nước quá cao không lắp được đầu dò.
- **Đánh giá và nhật ký:** bảng 11 tiêu chí tự đánh giá (không chặn thao tác) và nhật ký thao tác trên màn hình LabQuest.
- **Chuyển hạt:** kéo một bình (có hạt) tới bình khác để đổ 25 g sang; hạt đã ngâm giữ trạng thái ẩm và thời gian ngâm, hạt khô lẫn vào hạt ẩm thành bình hỗn hợp.
- **Sửa trong lượt kiểm:** đậy / mở nút khi bình có đầu dò LabQuest (trước đây không chặn); bridge kiểm thử `window.__t2b`.


### A – Thao tác với hạt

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

### B – Rót nước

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

### C – Gạn nước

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

### D – Nút đậy bình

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

### E – Đồng hồ và thời gian ngâm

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

### F – Lắp đặt đầu dò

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

### G – Nguồn điện và kết nối LabQuest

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

### H – Thu thập dữ liệu CO₂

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

### S – Kịch bản tổng hợp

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

---

## Đối chiếu bàn 2c (thuc-hanh-tu-do.html) với kịch bản tương tác tự do (119 mục)

Nguồn: tài liệu đặc tả TN 2c của ChatGPT (link thứ tư). Đã loại khỏi bảng 11 mục không đưa vào phạm vi thao tác của bàn 2c (B14, C05, C06, C11, C12, C13, E03, E06, E07, S07, S08). Các chức năng đặc tả đã chủ động lược bỏ (bật / tắt nguồn LabQuest, Bluetooth độc lập, lưu nhiều lần đo, kéo thả màng bọc…) không có trong bảng.

Ngày kiểm: 2026-12-09. Cách kiểm: **Chạy thử** = bộ kiểm thử tự động `kiem-thu-2c.js` điều khiển bàn 2c trong trình duyệt rồi đọc lại trạng thái; **Theo mã** = đọc mã, không có kịch bản chạy riêng.

Tất cả các mục còn lại trong bảng đều ✅ đạt.

### Tổng hợp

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

### Đã làm trong ba giai đoạn

- **Hạt và LabQuest tự do:** lấy hạt ra bằng nhíp hoặc bấm vào hạt, chuyển hạt giữa hai bình bằng kéo bình; gắn 1–2 đầu dò, bật nguồn riêng, đo 1–5 phút như bàn 2a và 2b.
- **Que diêm và khí:** hộp 6 que, thả que đang cháy vào bình nào cũng được, mỗi bình có CO₂ / O₂ riêng; que cháy ~3 giây rồi cộng CO₂ (ít dần khi O₂ cạn); màng bọc từng bình; bình hở thì CO₂ thoát dần; giữ nguyên CO₂ ban đầu khi bắt đầu đo; chặn gắn đầu dò và chặn đo khi que còn cháy.
- **Đánh giá và nhật ký:** bảng 11 tiêu chí tự đánh giá (không bắt buộc bình 1 là đối chứng) và nhật ký thao tác trên màn hình LabQuest.


### A – Thao tác với hạt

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

### B – Hộp diêm và que diêm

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

### C – Que diêm vào bình và khí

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

### D – Màng bọc thực phẩm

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

### E – Đồng hồ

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

### F – Lắp đặt đầu dò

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

### G – Nguồn điện và kết nối LabQuest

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

### H – Thu thập dữ liệu CO₂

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

### S – Kịch bản tổng hợp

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
