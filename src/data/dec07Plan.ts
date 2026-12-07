import type { StreamSlot } from "./streamSchedule.ts";

export const DECEMBER_07_SCHEDULE_X_URL =
  "https://x.com/Mily_chan36/status/2129706343653364020";
export const DECEMBER_07_ANNOUNCED_AT = "2026-12-07T07:35:00+09:00";
export const DECEMBER_07_NIGHT_STREAM_NEWS_ID =
  "2026-12-07-x-night-stream-2200";

/** 2026-12-07 07:35 JST の本人X。実配信記録とは別。終了時刻は案内なし。 */
export const december07StreamSlots: StreamSlot[] = [
  {
    date: "2026-12-07",
    time: "22:00",
    note: "本人X告知・夜配信（22:00〜に変更）",
  },
];
