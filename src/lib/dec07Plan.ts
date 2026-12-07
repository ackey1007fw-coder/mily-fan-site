import {
  DECEMBER_07_ANNOUNCED_AT,
  DECEMBER_07_SCHEDULE_X_URL,
  december07StreamSlots,
} from "../data/dec07Plan.ts";
import { upcomingSlots } from "../data/streamSchedule.ts";
import { adaptStreamSlots, type SupportCalendarResult } from "./supportCalendar.ts";

export function upcomingDec07Slots(now: number) {
  return now < Date.parse(DECEMBER_07_ANNOUNCED_AT)
    ? []
    : upcomingSlots(december07StreamSlots, [], now);
}

/** 本人告知を登録予定とは別に表示。同じ開始の登録枠があれば本人告知で置き換える。 */
export function withDec07Plan(
  calendar: SupportCalendarResult,
  now: number,
): SupportCalendarResult {
  if (now < Date.parse(DECEMBER_07_ANNOUNCED_AT)) return calendar;
  const announced = adaptStreamSlots(december07StreamSlots).map((item) => ({
    ...item,
    title: "SHOWROOM配信（本人告知の予定）",
    source: DECEMBER_07_SCHEDULE_X_URL,
  }));
  const keys = new Set(announced.map((item) => item.key));
  const day = calendar.days.find((item) => item.date === "2026-12-07");
  const items = [
    ...(day?.items ?? []).filter((item) => !keys.has(item.key)),
    ...announced,
  ].sort((a, b) => (a.startTime ?? "").localeCompare(b.startTime ?? ""));
  const days = [
    ...calendar.days.filter((item) => item.date !== "2026-12-07"),
    { date: "2026-12-07", items },
  ].sort((a, b) => a.date.localeCompare(b.date));
  return { ...calendar, days };
}
