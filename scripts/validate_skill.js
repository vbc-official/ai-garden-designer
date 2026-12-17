#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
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

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
