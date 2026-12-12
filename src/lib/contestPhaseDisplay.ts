import { tokyoDateKey } from "./monthCalendar.ts";
import type { ContestPhase } from "../data/contest.ts";
import {
  missCircleFourthRoundShowroomReview,
  missCircleFourthRoundWebVote,
  missCircleThirdRoundShowroomReview,
  missCircleThirdRoundWebVote,
  type SupportEventSchedule,
} from "../data/supportEvents.ts";
import {
  formatShortTokyoDate,
  formatShortTokyoEndDate,
} from "./supportCalendar.ts";

/** 日付だけで記録した審査は、終了日の翌日（日本時間）から履歴として扱う。 */
export function hasContestPhaseEnded(phase: ContestPhase | null, now: number): boolean {
  return Boolean(phase?.end && tokyoDateKey(now) > phase.end);
}

export function contestPhaseStatus(phase: ContestPhase, now: number) {
  const ended = hasContestPhaseEnded(phase, now);
  return {
    ended,
    label: ended ? "コンテストの記録" : "現在の審査段階",
    value: ended && phase.name === "ファイナル進出" ? "ファイナリスト" : phase.name,
  };
}

type TokyoDateTime = {
  date: string;
  hour: number;
  minute: string;
};

function parseIsoTokyo(value: string): TokyoDateTime | null {
  const match = /^(\d{4}-\d{2}-\d{2})T(\d{2}):(\d{2}):\d{2}(?:\.\d+)?\+09:00$/.exec(value);
  if (!match) return null;
  return {
    date: match[1],
    hour: Number(match[2]),
    minute: match[3],
  };
}

function confirmedPeriodBounds(schedule: SupportEventSchedule): {
  start: TokyoDateTime;
  end: TokyoDateTime;
} | null {
  if (schedule.state !== "confirmed-period" || schedule.allDay) return null;
  const start = parseIsoTokyo(schedule.start);
  const end = parseIsoTokyo(schedule.end);
  if (!start || !end) return null;
  return { start, end };
}

function formatClock(parts: TokyoDateTime): string {
  return `${parts.hour}:${parts.minute}`;
}

function formatConfirmedWindow(schedule: SupportEventSchedule): string | null {
  const bounds = confirmedPeriodBounds(schedule);
  if (!bounds) return null;
  return `${formatShortTokyoDate(bounds.start.date)} ${formatClock(bounds.start)}〜${formatShortTokyoDate(bounds.end.date)} ${formatClock(bounds.end)}`;
}

function isThirdRoundPhase(phase: ContestPhase): boolean {
  return (
    phase.name.includes("3次審査") &&
    phase.start === "2026-09-03" &&
    phase.end === "2026-09-13"
  );
}

function isFourthRoundPhase(phase: ContestPhase): boolean {
  return (
    (phase.name.includes("4次審査") || phase.name.includes("四次審査")) &&
    phase.start === "2026-10-02" &&
    phase.end === "2026-10-12"
  );
}

/** ContestPhase の日付だけから `9/3〜9/13` を作る。時刻は入れない。 */
export function contestPhaseDateRangeLabel(phase: ContestPhase): string | null {
  if (!phase.start || !phase.end) return null;
  return `${formatShortTokyoDate(phase.start)}〜${formatShortTokyoEndDate(phase.start, phase.end)}`;
}

export function contestPhaseHeading(phase: ContestPhase): string {
  const range = contestPhaseDateRangeLabel(phase);
  return range ? `${phase.name}（${range}）` : phase.name;
}

/**
 * 現在フェーズの公式審査時間。時刻は supportEvents から読む。
 * 三次審査はギフト審査とイベント審査を同じ窓でも行を分ける。
 */
export function contestOfficialWindowLines(
  phase: ContestPhase | null | undefined,
): string[] {
  if (!phase) return [];

  if (isFourthRoundPhase(phase)) {
    const web = formatConfirmedWindow(missCircleFourthRoundWebVote.schedule);
    const showroom = formatConfirmedWindow(
      missCircleFourthRoundShowroomReview.schedule,
    );
    const lines: string[] = [];
    if (web) lines.push(`WEB投票 ${web}`);
    if (showroom) {
      lines.push(`SHOWROOM審査 ${showroom}`);
      const end = confirmedPeriodBounds(
        missCircleFourthRoundShowroomReview.schedule,
      )?.end;
      if (end) {
        lines.push(`SHOWROOMは${formatShortTokyoDate(end.date)} ${formatClock(end)}終了`);
      }
    }
    return lines;
  }

  if (!isThirdRoundPhase(phase)) return [];

  const web = formatConfirmedWindow(missCircleThirdRoundWebVote.schedule);
  const showroom = formatConfirmedWindow(
    missCircleThirdRoundShowroomReview.schedule,
  );
  const lines: string[] = [];
  if (web) lines.push(`WEB投票 ${web}`);
  if (showroom) {
    lines.push(`SHOWROOM無料ギフト審査 ${showroom}`);
    lines.push(`SHOWROOMイベント審査 ${showroom}`);
    const end = confirmedPeriodBounds(missCircleThirdRoundShowroomReview.schedule)
      ?.end;
    if (end) {
      lines.push(`SHOWROOMは${formatShortTokyoDate(end.date)} ${formatClock(end)}終了`);
    }
  }
  return lines;
}

export function contestPhaseDisplayNote(phase: ContestPhase): string {
  return [contestPhaseHeading(phase), ...contestOfficialWindowLines(phase)].join(
    "\n",
  );
}

export function appendContestOfficialWindows(
  base: string,
  phase: ContestPhase | null | undefined,
): string {
  const lines = contestOfficialWindowLines(phase);
  return lines.length > 0 ? `${base}\n${lines.join("\n")}` : base;
}
