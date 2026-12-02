import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { describe, it } from "node:test";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { news } from "../src/data/news.ts";
import {
  slotEndMs,
  streamSchedule,
  upcomingSlots,
  withDecember2NightAnnouncedEnd,
} from "../src/data/streamSchedule.ts";

const X_URL = "https://x.com/Mily_chan36/status/2128053691135787424";
const SHOWROOM_URL = "https://www.showroom-live.com/r/circle2026_0734";
const IMAGE = "public/media/news/mily-b284-01-20261202-night-slot.jpg";
const IMAGE_SHA = "b93e555931d2a3c6730efe76619ed9c968e6a73bdd0010665632958f9f45436c";
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");

describe("2026-12-02 night time change", () => {
  it("keeps the source-backed 23:00-23:55 slot and does not restore 22:00", () => {
    const slots = streamSchedule.filter(({ date }) => date === "2026-12-02");
    assert.equal(slots.length, 1);
    assert.equal(slots[0].time, "23:00");
    assert.equal(slots[0].endTime, "23:55");
    assert.equal(slotEndMs(slots[0]), Date.parse("2026-12-02T23:55:00+09:00"));
    assert.equal(
      streamSchedule.some(({ date, time }) => date === "2026-12-02" && time === "22:00"),
      false,
    );
  });

  it("hides the confirmed slot at 23:55 and keeps it until then", () => {
    const slot = streamSchedule.find(
      ({ date, time }) => date === "2026-12-02" && time === "23:00",
    );
    assert.ok(slot);
    assert.equal(upcomingSlots([slot], [], Date.parse("2026-12-02T23:54:59+09:00")).length, 1);
    assert.equal(upcomingSlots([slot], [], Date.parse("2026-12-02T23:55:00+09:00")).length, 0);
  });

  it("adds the announced end only when the displayed start is 23:00 and has no end", () => {
    const added = withDecember2NightAnnouncedEnd([
      { date: "2026-12-02", time: "23:00", note: "SHOWROOM登録予定" },
    ]);
    assert.equal(added[0].endTime, "23:55");
    assert.match(added[0].note, /SHOWROOM登録予定/);
    assert.match(added[0].note, /告知画像/);

    const untouched = withDecember2NightAnnouncedEnd([
      { date: "2026-12-02", time: "22:00" },
      { date: "2026-12-02", time: "23:00", endTime: "23:30" },
    ]);
    assert.equal(untouched[0].endTime, undefined);
    assert.equal(untouched[1].endTime, "23:30");
  });

  it("records the X announcement, the self-hosted image, and the SHOWROOM start", () => {
    const item = news.find(({ id }) => id === "2026-12-02-showroom-night-time-change");
    assert.ok(item);
    assert.equal(item.date, "2026-12-02");
    assert.equal(item.source, X_URL);
    assert.equal(item.url, SHOWROOM_URL);
    assert.deepEqual(item.activityIds, ["live-stream"]);
    assert.match(item.body, /23:00〜23:55/);
    assert.match(item.body, /時間の変更|時間変更/);
    assert.equal(item.body.includes("22:00"), false);
    assert.equal(item.body.includes("公式"), false);
    assert.equal(item.body.includes("公認"), false);
    assert.equal(item.media?.kind, "image");
    assert.equal(item.media.src, "/media/news/mily-b284-01-20261202-night-slot.jpg");
    assert.equal(item.media.width, 626);
    assert.equal(item.media.height, 1200);
    assert.match(item.media.alt, /23:00〜23:55/);
    const bytes = readFileSync(path.join(root, IMAGE));
    assert.equal(bytes.length, 85031);
    assert.equal(createHash("sha256").update(bytes).digest("hex"), IMAGE_SHA);
    assert.equal(bytes.includes(Buffer.from("Exif")), false);
    assert.equal(bytes.includes(Buffer.from("pbs.twimg.com")), false);
  });

  it("applies the announced end after the existing schedule merge", () => {
    const hook = readFileSync(
      new URL("../src/lib/useStreamSchedule.ts", import.meta.url),
      "utf8",
    );
    assert.match(
      hook,
      /withShowroomNext\(toStreamScheduleView\(fetched, streamSchedule, now\), live, now\)/,
    );
    assert.match(hook, /withDecember2NightAnnouncedEnd\(view\.slots\)/);
  });
});
