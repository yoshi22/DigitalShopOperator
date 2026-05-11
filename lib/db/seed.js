// Run: node lib/db/seed.js
// Seeds industry templates (美容室 + 飲食店 for MVP pilot)
import "dotenv/config";
import { db } from "./index.js";
import { industryTemplates } from "./schema.js";

const TEMPLATES = [
  {
    id: "salon",
    name: "美容室",
    defaultFreq: "月24本（Google 8 / IG 12 / LINE 4）",
    defaultKpis: ["新規予約数", "指名率", "口コミ★4以上比率"],
    defaultNgWords: [
      "治る", "治療", "完治", "治癒",
      "育毛", "発毛", "養毛",
      "若返り", "アンチエイジング効果",
      "No.1", "最高", "最上",
      "効果保証", "絶対に", "必ず",
      "他店より", "業界最安",
    ],
    defaultContentCategories: ["スタイリスト紹介", "ビフォーアフター", "季節のスタイル"],
    defaultCarefulWords: ["施術効果の保証表現", "他店比較", "医療美容に近い表現"],
    defaultReportItems: ["閲覧数", "新規口コミ", "返信率", "投稿数"],
  },
  {
    id: "cafe",
    name: "観光地飲食店 / カフェ",
    defaultFreq: "月30本",
    defaultKpis: ["来店数", "外国人比率", "口コミ件数"],
    defaultNgWords: [
      "アレルギーなし（根拠なし）",
      "No.1", "一番美味しい",
      "絶対に", "必ず",
      "全員満足", "苦情なし",
      "健康に良い（断言）",
    ],
    defaultContentCategories: ["新メニュー", "季節限定", "スタッフ紹介"],
    defaultCarefulWords: ["アレルギー表記", "原材料表示"],
    defaultReportItems: ["経路検索", "外国人検索", "新規口コミ"],
  },
  {
    id: "nail",
    name: "ネイル / アイラッシュ",
    defaultFreq: "月20本（IG中心）",
    defaultKpis: ["指名予約率", "リピート率"],
    defaultNgWords: ["効果保証", "アレルギー表現", "No.1", "必ず"],
    defaultContentCategories: ["デザインギャラリー", "新作紹介"],
    defaultCarefulWords: ["効果保証", "アレルギー表現"],
    defaultReportItems: ["写真クリック", "新規口コミ", "保存数"],
  },
  {
    id: "este",
    name: "エステ / リラクゼーション",
    defaultFreq: "月16本",
    defaultKpis: ["新規来店", "コース継続率"],
    defaultNgWords: [
      "効果保証", "痩身保証", "医療類似表現",
      "治る", "完治", "必ず",
    ],
    defaultContentCategories: ["コース紹介", "セラピスト紹介"],
    defaultCarefulWords: ["効果・痩身保証", "医療類似表現", "ビフォーアフター"],
    defaultReportItems: ["閲覧数", "問合せ", "新規口コミ"],
  },
  {
    id: "seitai",
    name: "整体 / マッサージ",
    defaultFreq: "月12本",
    defaultKpis: ["新規来店", "再来率"],
    defaultNgWords: [
      "治る", "治癒", "治療",
      "腰痛を治す", "不調を解消",
      "完治", "医療類似",
    ],
    defaultContentCategories: ["施術メニュー", "院長紹介"],
    defaultCarefulWords: ["治療・治癒表現", "医療類似表現"],
    defaultReportItems: ["電話", "予約", "新規口コミ"],
  },
];

async function seed() {
  console.log("Seeding industry templates...");
  for (const t of TEMPLATES) {
    await db.insert(industryTemplates).values(t).onConflictDoUpdate({
      target: industryTemplates.id,
      set: {
        name:                     t.name,
        defaultFreq:              t.defaultFreq,
        defaultKpis:              t.defaultKpis,
        defaultNgWords:           t.defaultNgWords,
        defaultContentCategories: t.defaultContentCategories,
        defaultCarefulWords:      t.defaultCarefulWords,
        defaultReportItems:       t.defaultReportItems,
      },
    });
    console.log(`  ✓ ${t.id}: ${t.name}`);
  }
  console.log("Done.");
  process.exit(0);
}

seed().catch((e) => { console.error(e); process.exit(1); });
