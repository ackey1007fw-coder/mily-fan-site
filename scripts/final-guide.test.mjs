import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { contest } from "../src/data/contest.ts";
import { finalGuide, finalGuideContent, finalGuidePhase } from "../src/data/finalGuide.ts";
import {
  isValidSupportEvent,
  supportEvents,
  missCircleFinalCeremony,
  missCircleFinalShowroomDeadline,
  missCircleFinalWebVoteDeadline,
} from "../src/data/supportEvents.ts";

import { displayStatus, adaptContestSchedule } from "../src/lib/supportCalendar.ts";
import { contestPhaseStatus } from "../src/lib/contestPhaseDisplay.ts";
import { selectSupportToday } from "../src/lib/supportHub.ts";
import { selectHomeVoteActions, selectHomeVoteSpotlight } from "../src/lib/homePortal.ts";
import { links } from "../src/data/links.ts";
import { news } from "../src/data/news.ts";
import { selectActivityHighlights } from "../src/lib/activityContent.ts";

const source = (path) => readFile(new URL(`../src/${path}`, import.meta.url), "utf8");
const text = (content) => [content.eyebrow, content.heading, content.lead, ...content.items, content.cta.label, content.note].join("\n");

test("the shared result card thanks supporters and records the completed ceremony", () => {
  assert.equal(finalGuidePhase, "result");
  assert.equal(finalGuide, finalGuideContent.result);
  assert.equal(finalGuide.heading, "みりぃ、ファイナリストまでの歩み");
  assert.deepEqual(finalGuide.items, []);
  const body = text(finalGuide);
  for (const fact of [
    "三橋莉子", "Bブロック", "12人のファイナリスト", "ENTRY No. 734",
    "12月6日にファイナル審査が終了", "12月12日", "品川インターシティホール",
    "表彰式が開かれました", "ありがとうございました", "ラジオや配信", "非公式",
  ]) {
    assert.ok(body.includes(fact), fact);
  }
  assert.doesNotMatch(body, /投票する|最終日|本日|今夜|15:30|20:50|21:59|23:59|1日1票/);
  assert.doesNotMatch(body, /ウェディングドレス|後半戦|[0-9]+位|[0-9]pt|受賞|入賞/);
  assert.equal(finalGuide.cta.url, contest.entryUrl);
  assert.equal(finalGuide.cta.label, "公式ENTRY 734ページを見る");
});

test("the end of judging changes current actions without deleting the calendar entry", () => {
  const midnight = Date.parse("2026-12-07T00:00:00+09:00");
  const today = (now) => selectSupportToday({
    contest, now, streamSlots: [], streamRoomUrl: null, liveRoomUrl: null, radioPhase: "idle",
  }).find(item => item.key === "today:contest");
  assert.equal(today(midnight - 1)?.value, "ファイナル進出");
  assert.equal(today(midnight), undefined);
  assert.deepEqual(contestPhaseStatus(contest.currentPhase, midnight), {
    ended: true, label: "コンテストの記録", value: "ファイナリスト",
  });
  assert.deepEqual(adaptContestSchedule(contest).items[0].span, {
    start: "2026-11-26", end: "2026-12-06",
  });
  for (const now of [midnight, Date.parse("2026-12-13T00:00:00+09:00")]) {
    const input = { contest, now, links, supportEvents };
    assert.equal(selectHomeVoteSpotlight(input), null);
    const actions = selectHomeVoteActions(input);
    const entry = actions.find(action => action.url === contest.entryUrl);
    assert.equal(entry?.label, "ENTRY 734を見る");
    assert.equal(entry.note, undefined);
    assert.ok(actions.every(action => !action.url.includes("/vote/misscircle2026/")));
  }
});

test("the ceremony lasts one Tokyo day and the finalist milestone appears once", () => {
  const midnight = Date.parse("2026-12-13T00:00:00+09:00");
  assert.equal(displayStatus(missCircleFinalCeremony.schedule, midnight - 1), "live");
  assert.equal(displayStatus(missCircleFinalCeremony.schedule, midnight), "ended");
  assert.match(missCircleFinalCeremony.note, /表彰式が開かれました/);
  const milestones = selectActivityHighlights("miss-circle")
    .filter(item => item.id === "miss-circle-2026-final-advance");
  assert.equal(milestones.length, 1);
  assert.match(milestones[0].body, /12人のファイナリスト/);
  assert.doesNotMatch(milestones[0].body, /開催されます|予定/);
});

test("existing dated NEWS records no longer invite votes or attendance", () => {
  for (const id of [
    "2026-11-11-miss-circle-final-advance",
    "2026-11-16-final-penlight-colors",
    "2026-11-25-instagram-finalist-announce",
  ]) {
    const matches = news.filter(item => item.id === id);
    assert.equal(matches.length, 1);
    assert.equal(matches[0].date, id.slice(0, 10));
    assert.doesNotMatch(matches[0].body, /応援できます|応援しましょう|目印にしてください|続報をご確認/);
  }
});

test("standby phases never state an unconfirmed result, and the result text names no unannounced award", () => {
  const awaiting = finalGuideContent.awaitingResults;
  assert.equal(awaiting.cta.url, contest.entryUrl);
  assert.deepEqual(awaiting.items, []);
  assert.match(awaiting.note, /非公式/);
  assert.doesNotMatch(text(awaiting), /グランプリ|優勝|受賞|位/);
  assert.match(awaiting.lead, /審査は終了/);
  assert.doesNotMatch(text(finalGuideContent.result), /審査員特別賞|グランプリ|優勝/);
});

test("final deadlines are valid instants at the official 21:59 and 23:59 cut-offs", () => {
  assert.ok(isValidSupportEvent(missCircleFinalWebVoteDeadline));
  assert.ok(isValidSupportEvent(missCircleFinalShowroomDeadline));
  assert.equal(missCircleFinalWebVoteDeadline.schedule.at, "2026-12-06T23:59:59.999+09:00");
  assert.equal(missCircleFinalShowroomDeadline.schedule.at, "2026-12-06T21:59:59.999+09:00");
});

test("HOME and /support/ show the final guide instead of the October 5 Paton card", async () => {
  for (const page of ["App.tsx", "SupportPage.tsx"]) {
    const code = await source(page);
    assert.match(code, /<FinalGuide \/>/);
    assert.doesNotMatch(code, /PatonExTwoGuide/);
  }
});

test("vote video section follows the final deadline, not the fourth round", async () => {
  const code = await source("components/ProvidedVoteSupportVideo.tsx");
  assert.match(code, /missCircleFinalWebVoteDeadline/);
  assert.doesNotMatch(code, /FourthRound|四次審査/);
  assert.match(code, /contest\.entryUrl/);
});
