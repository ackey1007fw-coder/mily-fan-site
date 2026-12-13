import type { StreamRecap } from "./streamRecaps.ts";
import { buildTranscriptionNote } from "./streamRecapRules.ts";

export const streamRecap1209Night: StreamRecap = {
  id: "2026-12-09-night-showroom",
  date: "2026-12-09",
  dateLabel: "2026.12.09（水）",
  theme: "夜のラジオとファンレター",
  broadcastLabel: "録画開始21:00頃〜 約49分",
  platformLabel: "SHOWROOM",
  summary: "夜はラジオ形式で、ファンレターについて話しました。何を贈ればいいかという話から、手紙を受け取るうれしさや、書き出しに迷ったときの工夫へと話題が移りました。",
  highlights: [
    { timestamp: "0:14:05", title: "いちばんうれしい贈り物", body: "欲しいものを考えるうちに、手紙がいちばんうれしいと話しました。" },
    { timestamp: "0:41:36", title: "手紙を書くときの相談相手", body: "言葉に迷ったときは、AIに相談する方法もあると紹介しました。" },
  ],
  goals: [],
  ranking: [],
  timeline: [],
  nextNote: "",
  sourceLabel: "2026年12月9日 夜のSHOWROOM配信（配信メモ・保存録画の一部）",
  verifiedAt: "2026-12-12",
  transcriptionNote: buildTranscriptionNote({
    material: "提供された配信メモをもとに整理しました。録画の一部を画像で確認し、発言は原音で再確認していません。",
    stills: "静止画は掲載していません。",
  }),
};
