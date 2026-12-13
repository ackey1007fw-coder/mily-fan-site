import type { StreamRecap } from "./streamRecaps.ts";
import { buildTranscriptionNote } from "./streamRecapRules.ts";

export const streamRecap1208Night: StreamRecap = {
  id: "2026-12-08-night-showroom",
  date: "2026-12-08",
  dateLabel: "2026.12.08（火）",
  theme: "夜のクイズと漢字の特訓",
  broadcastLabel: "録画開始22:00頃〜 約98分",
  platformLabel: "SHOWROOM",
  summary: "ゼミでの発表準備から、三択クイズや表計算の関数の話へ。夜の後半には、漢字を特訓したときのことも振り返りました。",
  highlights: [
    { timestamp: "0:08:36", title: "90分のプレゼン", body: "ゼミでの長い発表を前に、準備の様子を話しました。" },
    { timestamp: "0:51:39", title: "関数のクイズ", body: "クイズの話題が続く中、今度はエクセルの関数が登場しました。" },
  ],
  goals: [],
  ranking: [],
  timeline: [],
  nextNote: "",
  sourceLabel: "2026年12月8日 夜のSHOWROOM配信（配信メモ・保存録画の一部）",
  verifiedAt: "2026-12-12",
  transcriptionNote: buildTranscriptionNote({
    material: "提供された配信メモをもとに整理しました。録画の一部を画像で確認し、発言は原音で再確認していません。",
    stills: "静止画は掲載していません。",
  }),
};
