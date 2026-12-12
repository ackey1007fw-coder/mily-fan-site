import type { StreamRecap } from "./streamRecaps.ts";
import { buildTranscriptionNote } from "./streamRecapRules.ts";

export const streamRecap1206Night: StreamRecap = {
  id: "2026-12-06-night-showroom",
  date: "2026-12-06",
  dateLabel: "2026.12.06（日）",
  theme: "夜の最終枠と感謝の言葉",
  broadcastLabel: "録画開始20:44頃〜 約149分",
  platformLabel: "SHOWROOM",
  summary: "ミスサークルのファイナル最終枠。クリスマスツリーの前で、みりぃが応援してくれた人たちへ感謝を伝えました。",
  highlights: [
    { timestamp: "1:22:59", title: "一緒に過ごした時間", body: "みんながここにいてくれたことが幸せだと話しました。" },
    { timestamp: "2:22:45", title: "笑顔で迎えた終盤", body: "最後に笑顔でいられたことを振り返りました。" },
  ],
  goals: [],
  ranking: [],
  timeline: [],
  nextNote: "",
  sourceLabel: "2026年12月6日 夜のSHOWROOM配信（配信メモ・保存録画の一部）",
  verifiedAt: "2026-12-12",
  transcriptionNote: buildTranscriptionNote({
    material: "提供された配信メモをもとに整理しました。録画の一部を画像で確認し、発言は原音で再確認していません。",
    stills: "静止画は掲載していません。",
  }),
};
