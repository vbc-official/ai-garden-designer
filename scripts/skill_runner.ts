import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
  "slug": "ai-garden-designer",
  "title": "AI Garden Designer - Plan balcony, courtyard, and backyard gardens by sunlight, climate zone, soil, and care schedule | Thiết kế ban công và sân vườn theo hướng nắng, khí hậu, bố cục cây trồng và lịch chăm sóc",
  "description": "Plan balcony, courtyard, and backyard gardens by sunlight, climate zone, soil, and care schedule. Thiết kế ban công và sân vườn theo hướng nắng, khí hậu, bố cục cây trồng và lịch chăm sóc. Target: Homeowners, Urban Gardeners / Chủ nhà, Người trồng cây ban công.",
  "prompts": [
    "Thiết kế mới ban công hoặc sân vườn (New Balcony & Yard Layout): Khi người dùng muốn bố trí cây xanh cho ban công chung cư, sân thượng, khoảng sân nhỏ hoặc góc giếng trời",
    "Chọn cây theo hướng nắng & khí hậu (Sun & Climate Plant Selection): Khi cần danh sách cây chịu nắng gắt hướng Tây, cây ưa bóng râm hoặc cây phù hợp khí hậu nhiệt đới gió mùa / ôn đới",
    "Lập lịch chăm sóc & tưới tiêu (Care & Maintenance Calendar): Khi người dùng hay quên tưới, cây hay bị úng/cháy lá hoặc cần lịch bón phân theo mùa"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

export function formatPromptChecklist(): string {
  return SKILL_SPEC.prompts.map((p, i) => `${i + 1}. [ ] ${p}`).join("\n");
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
