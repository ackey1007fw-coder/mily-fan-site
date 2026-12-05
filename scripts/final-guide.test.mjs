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

test("final guide shows the confirmed final schedule and links to the official entry page", () => {
  assert.equal(finalGuidePhase, "final");
  assert.equal(finalGuide, finalGuideContent.final);
  assert.equal(finalGuide.heading, "MISS CIRCLE 2026 ファイナル");
  const body = text(finalGuide);
  for (const fact of ["最終日", "20:50", "ファイナリスト", "Bブロック", "ENTRY No. 734", "12月6日 21:59", "12月6日 23:59", "1日1票", "12月12日 15:30", "品川インターシティホール", "非公式"]) {
    assert.ok(body.includes(fact), fact);
  }
  assert.equal(finalGuide.cta.url, contest.entryUrl);
});

test("later phases only swap text and never state an unconfirmed result", () => {
  for (const phase of ["awaitingResults", "result"]) {
    const content = finalGuideContent[phase];
    assert.equal(content.cta.url, contest.entryUrl);
    assert.deepEqual(content.items, []);
    assert.match(content.note, /非公式/);
    assert.doesNotMatch(text(content), /グランプリ|優勝|受賞|位/);
  }
  assert.match(finalGuideContent.awaitingResults.lead, /審査は終了/);
  assert.match(finalGuideContent.result.lead, /公式の発表をご確認ください/);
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
