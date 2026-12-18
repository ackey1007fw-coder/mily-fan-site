import { contest } from "./contest.ts";

/**
 * ホームと /support/ の上部に出す MISS CIRCLE 2026 ファイナル案内。
 *
 * 表示の切り替えは `finalGuidePhase` を書き換えるだけで行う。
 * - "final"           : ファイナル審査中（〜2026-12-06）
 * - "awaitingResults" : 審査終了後、表彰式まで（2026-12-07〜）
 * - "result"          : 表彰式当日以降（2026-12-12〜）。結果の事実は本人発表・
 *                        公式発表で確認できたものだけを `result` の文言へ反映
 *                        する。未確認の順位・受賞を書かない。
 */
export type FinalGuidePhase = "final" | "awaitingResults" | "result";

export type FinalGuideContent = {
  eyebrow: string;
  heading: string;
  lead: string;
  /** 日程などの箇条書き。不要な段階では空配列。 */
  items: string[];
  cta: { label: string; url: string };
  note: string;
};

export const finalGuidePhase: FinalGuidePhase = "result";

const EYEBROW = "MISS CIRCLE 2026 · ENTRY No. 734";
const NOTE = "日時は日本時間です。最新の案内は公式ページをご確認ください。ファン制作の非公式案内です。";

export const finalGuideContent: Record<FinalGuidePhase, FinalGuideContent> = {
  final: {
    eyebrow: EYEBROW,
    heading: "MISS CIRCLE 2026 ファイナル",
    lead: "本日12月6日は、ファイナル最終日。みりぃ（三橋莉子）は、ファイナリスト（Bブロック・ENTRY No. 734）として最終審査に挑んでいます。最後まで一緒に応援しましょう。",
    items: [
      "SHOWROOM最終枠：今夜20:50〜21:59（審査は12月6日 21:59まで）",
      "WEB投票：本日12月6日 23:59まで（1日1票）",
      "表彰式：12月12日 15:30・品川インターシティホール",
    ],
    cta: { label: "公式ENTRY 734ページで投票する", url: contest.entryUrl },
    note: NOTE,
  },
  awaitingResults: {
    eyebrow: EYEBROW,
    heading: "MISS CIRCLE 2026 ファイナル",
    lead: "ファイナルの審査は終了しました。結果の発表を一緒に待ちましょう。",
    items: [],
    cta: { label: "公式ENTRY 734ページを見る", url: contest.entryUrl },
    note: NOTE,
  },
  result: {
    eyebrow: EYEBROW,
    heading: "みりぃ、ファイナリストまでの歩み",
    lead: [
      "Bブロックから挑戦を始めたみりぃ（三橋莉子）さんは、セミファイナルを突破し、12人のファイナリストの一人に選ばれました。12月6日にファイナル審査が終了し、12月12日には品川インターシティホールで表彰式が開かれました。",
      "一票を届けてくださった方、配信で声をかけてくださった方、そっと見守ってくださった方。みりぃの挑戦を一緒に応援してくださり、本当にありがとうございました。",
      "これからも、ラジオや配信でみりぃの声を一緒に楽しみましょう。🍅✨",
    ].join("\n\n"),
    items: [],
    cta: { label: "公式ENTRY 734ページを見る", url: contest.entryUrl },
    note: "ファンが運営する非公式サイトです。",
  },
};

export const finalGuide: FinalGuideContent = finalGuideContent[finalGuidePhase];
