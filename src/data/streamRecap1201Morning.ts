import type { StreamRecap } from "./streamRecaps.ts";
import { buildTranscriptionNote } from "./streamRecapRules.ts";

export const streamRecap1201Morning: StreamRecap = {
  id: "2026-12-01-morning-showroom",
  date: "2026-12-01",
  dateLabel: "2026.12.01（火）",
  theme: "朝の寝落ち話とラジオの思い出",
  broadcastLabel: "録画開始06:01頃〜 約31分",
  platformLabel: "SHOWROOM",
  summary: "布団の中に入る前に、上でそのまま寝てしまったというみりぃ。朝の失敗談に続いて、ラジオで曲を紹介するときに言い間違えた話も飛び出しました。",
  highlights: [
    { timestamp: "0:01:31", title: "布団の上で", body: "目が覚めるとスマホの充電も残りわずか。寝落ちしたときの様子を振り返りました。" },
    { timestamp: "0:26:08", title: "ラジオの曲紹介", body: "曲紹介で、勢いよく別の言葉を口にしてしまったエピソードを話しました。" },
  ],
  goals: [],
  ranking: [],
  timeline: [],
  nextNote: "",
  sourceLabel: "2026年12月1日 朝のSHOWROOM配信（配信メモ・保存録画の一部）",
  verifiedAt: "2026-12-12",
  transcriptionNote: buildTranscriptionNote({
    material: "提供された配信メモをもとに整理しました。録画の一部を画像で確認し、発言は原音で再確認していません。",
    stills: "静止画は掲載していません。",
  }),
};
