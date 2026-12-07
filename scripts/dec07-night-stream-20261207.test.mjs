import assert from "node:assert/strict";
import { test } from "node:test";
import {
  DECEMBER_07_ANNOUNCED_AT,
  DECEMBER_07_NIGHT_STREAM_NEWS_ID,
  DECEMBER_07_SCHEDULE_X_URL,
  december07StreamSlots,
} from "../src/data/dec07Plan.ts";
import { upcomingDec07Slots, withDec07Plan } from "../src/lib/dec07Plan.ts";
import { VISIBLE_AFTER_START_MS } from "../src/data/streamSchedule.ts";
import { nextSupportEventBoundary } from "../src/lib/useSupportEventClock.ts";
import { news, sortNewsByDateDesc } from "../src/data/news.ts";
import { adaptStreamSlots } from "../src/lib/supportCalendar.ts";

const cardText = (entry) => [entry.body, ...(entry.notes ?? [])].join("\n");
const at = (date, time) => Date.parse(`${date}T${time}+09:00`);

test("December 7 night slot stays hidden until the X post and expires 3 hours after the announced start", () => {
  assert.equal(
    DECEMBER_07_SCHEDULE_X_URL,
    "https://x.com/Mily_chan36/status/2129706343653364020",
  );
  assert.equal(DECEMBER_07_ANNOUNCED_AT, "2026-12-07T07:35:00+09:00");
  assert.deepEqual(
    december07StreamSlots.map((slot) => [slot.date, slot.time, slot.endTime]),
    [["2026-12-07", "22:00", undefined]],
  );
  assert.match(december07StreamSlots[0].note, /本人X告知/);
  assert.match(december07StreamSlots[0].note, /22:00〜に変更/);
  assert.deepEqual(upcomingDec07Slots(at("2026-12-07", "07:34:59")), []);
  assert.deepEqual(
    upcomingDec07Slots(at("2026-12-07", "07:35:00")).map((slot) => slot.time),
    ["22:00"],
  );
  assert.deepEqual(
    upcomingDec07Slots(at("2026-12-07", "22:00:00")).map((slot) => slot.time),
    ["22:00"],
  );
  assert.deepEqual(
    upcomingDec07Slots(at("2026-12-08", "00:59:59")).map((slot) => slot.time),
    ["22:00"],
  );
  assert.deepEqual(upcomingDec07Slots(at("2026-12-08", "01:00:00")), []);
  assert.equal(
    nextSupportEventBoundary(at("2026-12-07", "07:34:00")),
    at("2026-12-07", "07:35:00"),
  );
  assert.equal(
    nextSupportEventBoundary(at("2026-12-07", "21:59:00")),
    at("2026-12-07", "22:00:00"),
  );
  assert.equal(
    nextSupportEventBoundary(at("2026-12-07", "22:00:00")),
    at("2026-12-07", "22:00:00") + VISIBLE_AFTER_START_MS,
  );
});

test("calendar overlays the announced 12/7 22:00 window without dropping unrelated slots", () => {
  const calendar = {
    days: [
      {
        date: "2026-12-07",
        items: adaptStreamSlots([
          { date: "2026-12-07", time: "21:00", note: "SHOWROOM登録予定" },
        ]),
      },
    ],
    pending: [],
    availability: { showroomSchedule: "ok" },
  };
  assert.equal(withDec07Plan(calendar, at("2026-12-07", "07:34:00")), calendar);
  const result = withDec07Plan(calendar, at("2026-12-07", "16:15:00"));
  assert.equal(calendar.days[0].items.length, 1, "input is not mutated");
  assert.deepEqual(
    result.days[0].items.map((item) => item.startTime),
    ["21:00", "22:00"],
  );
  const announced = result.days[0].items.find((item) => item.startTime === "22:00");
  assert.equal(announced.endTime, null);
  assert.equal(announced.title, "SHOWROOM配信（本人告知の予定）");
  assert.equal(announced.source, DECEMBER_07_SCHEDULE_X_URL);
  const replaced = {
    days: [
      {
        date: "2026-12-07",
        items: adaptStreamSlots([{ date: "2026-12-07", time: "22:00" }]),
      },
    ],
    pending: [],
    availability: { showroomSchedule: "ok" },
  };
  const overlay = withDec07Plan(replaced, at("2026-12-07", "16:15:00"));
  assert.equal(overlay.days[0].items.length, 1);
  assert.equal(overlay.days[0].items[0].source, DECEMBER_07_SCHEDULE_X_URL);
});

test("12/7 NEWS is the sourced Latest lead without media or an invented end time", async () => {
  const items = news.filter((item) => item.id === DECEMBER_07_NIGHT_STREAM_NEWS_ID);
  assert.equal(items.length, 1);
  const item = items[0];
  assert.equal(news[2], item);
  assert.equal(item.date, "2026-12-07");
  assert.deepEqual(item.activityIds, ["live-stream"]);
  assert.equal(item.source, DECEMBER_07_SCHEDULE_X_URL);
  assert.equal(
    sortNewsByDateDesc(news.filter((entry) => entry.date <= item.date || entry.id === item.id))[2],
    item,
  );
  assert.match(item.title, /22:00/);
  assert.match(cardText(item), /夜配信/);
  assert.match(cardText(item), /22:00〜/);
  assert.match(cardText(item), /変更/);
  assert.match(cardText(item), /終了時刻の案内はありません/);
  assert.match(cardText(item), /告知予定/);
  assert.match(cardText(item), /配信記録ではありません/);
  assert.doesNotMatch(item.body, /公認|本人運営|23:00|Mixch|朝配信/);
  assert.doesNotMatch(`${item.title}\n${item.body}`, /このサイトは公式|公式ファンサイト/);
  assert.equal(item.media, undefined);
  assert.equal(item.xEmbed, undefined);
  assert.equal(item.relatedUrl, "/support/");
  const published = [item.title, item.body, item.source, item.sourceLabel].join("\n");
  assert.doesNotMatch(published, /pbs\.twimg\.com|twimg\.com|video\.twimg/);
  const { verifyNews } = await import("./content-invariants.mjs");
  assert.deepEqual(verifyNews(items), []);
});
