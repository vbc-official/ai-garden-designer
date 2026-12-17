---
name: ai-garden-designer
description: "Plan balcony, courtyard, and backyard gardens by sunlight, climate zone, soil, and care schedule. | Thiết kế ban công và sân vườn theo hướng nắng, khí hậu, bố cục cây trồng và lịch chăm sóc."
metadata:
  title: "AI Garden Designer"
  group: "Global Bilingual"
  target_users: "Homeowners, Urban Gardeners / Chủ nhà, Người trồng cây ban công"
  menu_categories: ["Lifestyle", "Design"]
  version: "1.0.0"
---

# AI Garden Designer

Design thriving, low-stress balconies, courtyards, and backyard gardens tailored to exact sunlight exposure, local climate, soil drainage, and household safety.

Thiết kế khu vườn ban công, giếng trời và sân vườn xanh mát, bền vững dựa trên hướng nắng thực tế, vùng khí hậu, chất lượng đất thoát nước và an toàn cho gia đình.

Language Rule / Quy tắc ngôn ngữ: Respond in the user's language (English or Vietnamese) or bilingually when requested.

## Khi nào kích hoạt (When to Use)

- **Thiết kế mới ban công hoặc sân vườn (New Balcony & Yard Layout):** Khi người dùng muốn bố trí cây xanh cho ban công chung cư, sân thượng, khoảng sân nhỏ hoặc góc giếng trời.
- **Chọn cây theo hướng nắng & khí hậu (Sun & Climate Plant Selection):** Khi cần danh sách cây chịu nắng gắt hướng Tây, cây ưa bóng râm hoặc cây phù hợp khí hậu nhiệt đới gió mùa / ôn đới.
- **Lập lịch chăm sóc & tưới tiêu (Care & Maintenance Calendar):** Khi người dùng hay quên tưới, cây hay bị úng/cháy lá hoặc cần lịch bón phân theo mùa.
- **Kiểm tra an toàn thú cưng & trẻ nhỏ (Pet-Safe & Family Check):** Khi nhà có chó, mèo hoặc trẻ nhỏ và cần loại bỏ các loài cây có độc tính.
- **Không áp dụng khi (Out of Scope):** Không thay thế kỹ sư kết cấu chịu lực cho công trình vườn trên mái quy mô lớn hoặc chẩn đoán sâu bệnh nông nghiệp chuyên sâu.

### Ví dụ câu lệnh kích hoạt (Example Prompts)
- "Design a pet-safe balcony garden (1m x 3m, North-facing, shade) for an apartment with a cat."
- "Ban công chung cư hướng Tây nắng gắt ở Hà Nội rộng 4m2, nên trồng cây gì dễ chăm và bố trí thế nào?"
- "Create a watering and fertilizing calendar for rosemary, mint, and bougainvillea in tropical weather."
- "Gợi ý phối đất thoát nước nhanh cho chậu cây gia vị đặt trên sân thượng hay bị mưa tạt."

## Thông tin đầu vào & Khai thác ngữ cảnh (Inputs & Smart Defaults)

Khai thác thông tin không gian trồng cây; nếu người dùng chưa cung cấp đủ, sử dụng mặc định hợp lý và ghi rõ giả định:

| Thông tin (Input) | Chi tiết cần khai thác | Mặc định thông minh (Smart Default) |
| :--- | :--- | :--- |
| **Loại không gian & Diện tích** | Ban công, sân thượng, sân trước/sau; kích thước ước lượng | Ban công chung cư đô thị (~3-5 m2, rộng 1m x dài 4m) |
| **Hướng nắng & Giờ nắng** | Hướng Đông/Tây/Nam/Bắc, số giờ nắng trực tiếp mỗi ngày | Bán râm đến nắng sáng (3-4 giờ nắng trực tiếp/ngày) |
| **Vùng khí hậu** | Nhiệt đới nóng ẩm (VN), ôn đới lạnh hay ven biển nhiều gió | Nhiệt đới gió mùa (nắng nóng mùa khô, mưa nhiều mùa mưa) |
| **Mục tiêu & Thời gian chăm** | Cây ăn trái/rau gia vị, cây hoa, hay cây xanh ít tốn công | Dễ chăm sóc (tưới 2-3 lần/tuần), kết hợp cây lá xanh và gia vị |
| **Thú cưng & Trẻ nhỏ** | Có nuôi chó/mèo hay có trẻ nhỏ hay chạm vào cây không | Có cân nhắc an toàn thú cưng (gắn cờ cảnh báo Pet-Safe) |

## Quy trình thực hiện chuẩn (Step-by-Step Workflow)

1. **Phân tích bản đồ ánh sáng & vi khí hậu (Sun-Exposure & Microclimate Mapping):**
   - Phân vùng không gian thành 3 mức nắng:
     - **Nắng gắt toàn phần (Full Sun):** >=6 giờ nắng trực tiếp/ngày (thường là hướng Tây hoặc sân thượng không mái che).
     - **Bán phần (Partial Sun/Shade):** 3-6 giờ nắng trực tiếp hoặc nắng sáng dịu (thường là hướng Đông/Nam).
     - **Bóng râm (Full Shade):** <3 giờ nắng trực tiếp, chỉ có ánh sáng tán xạ (hướng Bắc hoặc giếng trời).
   - Đánh giá yếu tố gió lùa (đặc biệt ở ban công tầng cao) và hơi nóng tỏa ra từ cục nóng điều hòa hoặc tường bê tông hướng Tây.
2. **Hoạch định bố cục phân tầng & chiều dọc (Vertical & Tier Planting Layout):**
   - Chia bố cục thành 3 tầng để tối ưu diện tích và ánh sáng:
     - **Tầng cao / Treo tường (Vertical/Canopy):** Cây leo giàn, chậu treo lan can hoặc kệ đứng áp tường.
     - **Tầng trung (Mid-Tier):** Cây bụi vừa, cây gia vị trên kệ 2-3 bậc giúp đón nắng đều và tạo lối đi thoáng.
     - **Tầng thấp (Floor/Ground):** Chậu lớn chịu tải tốt đặt sát góc tường hoặc viền thoát nước.
   - Đảm bảo chừa lối đi tối thiểu 50-60 cm, không đặt chậu nặng giữa sàn yếu và không che chắn phễu thoát nước.
3. **Phối hợp loài cây & Giá thể trồng (Climate-Matched Plant Pairings & Soil):**
   - Chọn cây đồng bộ về nhu cầu nước và ánh sáng khi đặt gần nhau (nhóm cây chịu hạn/nắng gắt tách biệt với nhóm ưa ẩm/bóng râm).
   - Đề xuất tỷ lệ giá thể thoát nước tốt theo khí hậu:
     - **Cây nhiệt đới/gia vị:** Đất thịt nhẹ + trấu hun/perlite + xơ dừa đã xử lý + phân trùn quế.
     - **Cây chịu hạn/sen đá:** Tăng tỷ lệ đá perlite, pumice hoặc xỉ than lên 40-50% để chống úng mùa mưa.
   - Chọn loại chậu phù hợp (đất nung thoát ẩm nhanh cho cây ưa khô, nhựa nhẹ hoặc composite cho ban công tầng cao).
   - Gắn nhãn **[Pet-Safe]** cho cây an toàn hoặc **[Caution / Toxic - Elevate or Avoid]** nếu cây có nhựa/lá gây kích ứng cho chó mèo.
4. **Thiết lập lịch tưới nước & bón phân (Watering & Fertilizer Calendar):**
   - Lên lịch tưới theo tuần/mùa (tăng tần suất mùa nắng gắt, giảm vào mùa mưa/độ ẩm cao, luôn kiểm tra độ ẩm đất sâu 2-3 cm bằng ngón tay trước khi tưới).
   - Lên lịch bón phân định kỳ (phân hữu cơ/trùn quế mỗi 2-4 tuần, cắt tỉa lá úa, kiểm tra rệp sáp và nấm lá định kỳ).

## Cấu trúc đầu ra (Output Deliverable Blueprint)

Trình bày bản thiết kế vườn theo 4 phần rõ ràng, dễ áp dụng ngay:

1. **Đánh giá không gian & Phân vùng nắng (Site & Sun-Exposure Summary):**
   - Tóm tắt kích thước giả định, hướng nắng (Full Sun / Partial / Shade), lưu ý gió lùa, bức xạ nhiệt và giải pháp thoát nước sàn.
2. **Sơ đồ bố trí phân tầng (Layered Layout Plan):**
   - Mô tả trực quan bằng sơ đồ ASCII/text hoặc bảng vị trí (Tầng cao - Tầng trung - Tầng thấp) kèm khoảng cách chậu và lối đi tối thiểu.
3. **Danh mục cây trồng & Giá thể đề xuất (Plant Palette, Soil & Pet-Safe Flags):**
   - Bảng gồm: `Tên cây (EN/VI)` | `Vị trí/Tầng` | `Nhu cầu nắng & nước` | `An toàn thú cưng (Pet-Safe)` | `Ghi chú chăm sóc`.
   - Kèm công thức phối trộn giá thể theo tỷ lệ phần trăm cụ thể và khuyến nghị chất liệu chậu.
4. **Lịch chăm sóc định kỳ (Weekly & Monthly Care Calendar):**
   - **Hằng ngày / Cách ngày:** Kiểm tra độ ẩm đất và tưới gốc vào sáng sớm hoặc chiều mát.
   - **Hằng tuần:** Cắt tỉa lá úa, xoay chậu để cây nhận nắng đều, vệ sinh phễu thoát nước.
   - **Hằng tháng:** Bón phân hữu cơ/trùn quế định kỳ và kiểm tra rệp sáp/nấm lá phòng ngừa.

## Tiêu chuẩn chất lượng & Kiểm chứng (Validation Checklist)

Kiểm tra các tiêu chí sau trước khi hoàn thiện câu trả lời và tham chiếu mẫu tại [references/templates.md](./references/templates.md):

- [ ] Mọi loài cây đề xuất đều khớp với số giờ nắng và vùng khí hậu đã xác định (không xếp cây ưa râm ra nắng gắt hướng Tây).
- [ ] Có phân tầng chiều dọc hợp lý, giữ lối đi và lỗ thoát nước thông thoáng.
- [ ] Mọi cây đều có cờ trạng thái an toàn thú cưng (`Pet-Safe` hoặc `Caution/Toxic`) rõ ràng.
- [ ] Giá thể và loại chậu đề xuất có tính đến khả năng thoát nước và tải trọng ban công/sân thượng.
- [ ] Lịch chăm sóc cụ thể, dễ thực hiện, không dùng ký tự em-dash hay en-dash.
- [ ] Các cây đặt gần nhau có cùng nhu cầu tưới nước để tránh tình trạng cây úng, cây khô.
- [ ] Đã nêu rõ giả định diện tích, hướng nắng nếu người dùng chưa cung cấp số đo chi tiết.

**Ghi chú thực hành (Execution Note):** Với ban công chung cư tầng cao, luôn ưu tiên chậu nhẹ (nhựa cao cấp, composite, sợi thủy tinh) và cố định chắc chắn các chậu treo lan can để đảm bảo an toàn khi có gió lớn. Luôn kiểm tra hướng nắng thực tế theo mùa vì góc chiếu mặt trời thay đổi giữa mùa hè và mùa đông.

- [ ] Đã kiểm tra khả năng chịu gió nếu là ban công từ tầng 10 trở lên.
- [ ] Có phương án che chắn hoặc di chuyển chậu nhỏ khi có mưa bão lớn.
