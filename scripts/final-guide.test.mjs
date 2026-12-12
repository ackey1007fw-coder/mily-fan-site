import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { contest } from "../src/data/contest.ts";
import { finalGuide, finalGuideContent, finalGuidePhase } from "../src/data/finalGuide.ts";
import {
  isValidSupportEvent,
  missCircleFinalShowroomDeadline,
  missCircleFinalWebVoteDeadline,
} from "../src/data/supportEvents.ts";

const source = (path) => readFile(new URL(`../src/${path}`, import.meta.url), "utf8");
const text = (content) => [content.eyebrow, content.heading, content.lead, ...content.items, content.cta.label, content.note].join("\n");

test("final guide shows the announced second-half result and today's ceremony, with no voting call to action", () => {
  assert.equal(finalGuidePhase, "result");
  assert.equal(finalGuide, finalGuideContent.result);
  assert.equal(finalGuide.heading, "MISS CIRCLE 2026 ファイナル");
  const body = text(finalGuide);
  for (const fact of ["ファイナル審査は12月6日に終了しました", "ファイナリスト", "Bブロック", "ENTRY No. 734", "後半戦の結果：10位・3,078,585pt", "12月7日、本人発表", "表彰式：本日12月12日 15:30", "品川インターシティホール", "ウェディングドレスで出席", "非公式"]) {
    assert.ok(body.includes(fact), fact);
  }
  for (const stale of ["投票する", "最終日", "20:50", "21:59", "23:59", "1日1票"]) {
    assert.ok(!body.includes(stale), stale);
  }
  assert.equal(finalGuide.cta.url, contest.entryUrl);
  assert.doesNotMatch(finalGuide.cta.label, /投票/);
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
