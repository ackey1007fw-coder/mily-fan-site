import type { StreamRecap } from "./streamRecaps.ts";
import { buildTranscriptionNote } from "./streamRecapRules.ts";

export const streamRecap1210Night: StreamRecap = {
  id: "2026-12-10-night-showroom",
  date: "2026-12-10",
  dateLabel: "2026.12.10（木）",
  theme: "夜のトークと木曜日のエール",
  broadcastLabel: "録画開始22:00頃〜 約74分",
  platformLabel: "SHOWROOM",
  summary: "木曜日を乗り切ったみんなに、みりぃがねぎらいの言葉を送りました。応援するペースや、壁にぶつかったときの気持ちにも話が広がりました。",
  highlights: [
    { timestamp: "0:17:03", title: "応援のペース", body: "応援を義務のように感じなくていい、とリスナーに伝えました。" },
    { timestamp: "0:34:40", title: "泣きたいときは", body: "喜怒哀楽の話から、泣きたいときには泣いてもいいと語りました。" },
    { timestamp: "1:09:09", title: "木曜日のおつかれさま", body: "週の後半まで頑張った人たちへ、ねぎらいの言葉を届けました。" },
  ],
  goals: [],
  ranking: [],
  timeline: [],
  nextNote: "",
  sourceLabel: "2026年12月10日 夜のSHOWROOM配信（配信メモ・保存録画の一部）",
  verifiedAt: "2026-12-12",
  transcriptionNote: buildTranscriptionNote({
    material: "提供された配信メモをもとに整理しました。録画の一部を画像で確認し、発言は原音で再確認していません。",
    stills: "静止画は掲載していません。",
  }),
};
