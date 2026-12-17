# AI Garden Designer

> **EN:** Plan balcony, courtyard, and backyard gardens by sunlight, climate zone, soil, and care schedule | **VI:** Thiết kế ban công và sân vườn theo hướng nắng, khí hậu, bố cục cây trồng và lịch chăm sóc
> **Target Users / Đối tượng:** Homeowners, Urban Gardeners / Chủ nhà, Người trồng cây ban công | **Group:** Global Bilingual | **Categories:** `Lifestyle, Design`

Plan balcony, courtyard, and backyard gardens by sunlight, climate zone, soil, and care schedule. Thiết kế ban công và sân vườn theo hướng nắng, khí hậu, bố cục cây trồng và lịch chăm sóc.

---

## When to Use / Khi nào sử dụng

- **Thiết kế mới ban công hoặc sân vườn (New Balcony & Yard Layout):** Khi người dùng muốn bố trí cây xanh cho ban công chung cư, sân thượng, khoảng sân nhỏ hoặc góc giếng trời.
- **Chọn cây theo hướng nắng & khí hậu (Sun & Climate Plant Selection):** Khi cần danh sách cây chịu nắng gắt hướng Tây, cây ưa bóng râm hoặc cây phù hợp khí hậu nhiệt đới gió mùa / ôn đới.
- **Lập lịch chăm sóc & tưới tiêu (Care & Maintenance Calendar):** Khi người dùng hay quên tưới, cây hay bị úng/cháy lá hoặc cần lịch bón phân theo mùa.
- **Kiểm tra an toàn thú cưng & trẻ nhỏ (Pet-Safe & Family Check):** Khi nhà có chó, mèo hoặc trẻ nhỏ và cần loại bỏ các loài cây có độc tính.
- **Không áp dụng khi (Out of Scope):** Không thay thế kỹ sư kết cấu chịu lực cho công trình vườn trên mái quy mô lớn hoặc chẩn đoán sâu bệnh nông nghiệp chuyên sâu.

## Workflow / Quy trình thực hiện

1. **Phân tích bản đồ ánh sáng & vi khí hậu (Sun-Exposure & Microclimate Mapping):**
2. **Hoạch định bố cục phân tầng & chiều dọc (Vertical & Tier Planting Layout):**
3. **Phối hợp loài cây & Giá thể trồng (Climate-Matched Plant Pairings & Soil):**
4. **Thiết lập lịch tưới nước & bón phân (Watering & Fertilizer Calendar):**

## Inside This Skill / Tài liệu bên trong

- [skills/ai-garden-designer/SKILL.md](./skills/ai-garden-designer/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-garden-designer/references/templates.md](./skills/ai-garden-designer/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-garden-designer.git
```

### Antigravity (Plugin)
Copy `ai-garden-designer/` into your plugins directory / Chép thư mục `ai-garden-designer/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-garden-designer\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-garden-designer/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-garden-designer/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-garden-designer/SKILL.md` and bilingual templates in `skills/ai-garden-designer/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Thiết kế mới ban công hoặc sân vườn (New Balcony & Yard Layout): Khi người dùng muốn bố trí cây xanh cho ban công chung cư, sân thượng, khoảng sân nhỏ hoặc góc giếng trời"*
- *"Chọn cây theo hướng nắng & khí hậu (Sun & Climate Plant Selection): Khi cần danh sách cây chịu nắng gắt hướng Tây, cây ưa bóng râm hoặc cây phù hợp khí hậu nhiệt đới gió mùa / ôn đới"*
- *"Lập lịch chăm sóc & tưới tiêu (Care & Maintenance Calendar): Khi người dùng hay quên tưới, cây hay bị úng/cháy lá hoặc cần lịch bón phân theo mùa"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
