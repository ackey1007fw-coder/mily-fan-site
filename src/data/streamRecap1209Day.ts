import type { StreamRecap } from "./streamRecaps.ts";
import { buildTranscriptionNote } from "./streamRecapRules.ts";

export const streamRecap1209Day: StreamRecap = {
  id: "2026-12-09-day-showroom",
  date: "2026-12-09",
  dateLabel: "2026.12.09（水）",
  theme: "昼の作文と配信の思い出",
  broadcastLabel: "録画開始14:40頃〜 約112分",
  platformLabel: "SHOWROOM",
  summary: "ドレスのサイズを測った話に、初めて配信ボタンを押したときの思い出。昼の配信では、けんもほろろを使った作文にも挑戦しました。",
  highlights: [
    { timestamp: "0:12:49", title: "メジャーの代わりに", body: "ドレスのサイズを知るために、ネクタイを使って測った話をしました。" },
    { timestamp: "1:03:43", title: "作文のお題", body: "けんもほろろという言葉を、どう文章に入れるか考えました。" },
  ],
  goals: [],
  ranking: [],
  timeline: [],
  nextNote: "",
  sourceLabel: "2026年12月9日 昼のSHOWROOM配信（配信メモ・保存録画の一部）",
  verifiedAt: "2026-12-12",
  transcriptionNote: buildTranscriptionNote({
    material: "提供された配信メモをもとに整理しました。録画の一部を画像で確認し、発言は原音で再確認していません。",
    stills: "静止画は掲載していません。",
  }),
};
