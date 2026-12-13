import type { StreamRecap } from "./streamRecaps.ts";
import { buildTranscriptionNote } from "./streamRecapRules.ts";

export const streamRecap1206Morning: StreamRecap = {
  id: "2026-12-06-morning-showroom",
  date: "2026-12-06",
  dateLabel: "2026.12.06（日）",
  theme: "朝のあいさつと新しい座椅子",
  broadcastLabel: "録画開始06:25頃〜 約20分",
  platformLabel: "SHOWROOM",
  summary: "ファイナル最終日の朝。起こしてくれたお母さんへの感謝を伝え、新しく使い始めた座椅子の話もしました。",
  highlights: [
    { timestamp: "0:07:57", title: "座椅子の使い心地", body: "新しい座椅子に座ってみた感想を話しました。" },
    { timestamp: "0:08:12", title: "朝のお礼", body: "朝から歌えることに触れ、お母さんへのお礼を口にしました。" },
  ],
  goals: [],
  ranking: [],
  timeline: [],
  nextNote: "",
  sourceLabel: "2026年12月6日 朝のSHOWROOM配信（配信メモ・保存録画の一部）",
  verifiedAt: "2026-12-12",
  transcriptionNote: buildTranscriptionNote({
    material: "提供された配信メモをもとに整理しました。録画の一部を画像で確認し、発言は原音で再確認していません。",
    stills: "静止画は掲載していません。",
  }),
};
