import assert from "node:assert/strict";
import { test } from "node:test";
import { news } from "../src/data/news.ts";

test("12/5 documentary-style reel NEWS keeps the confirmed details", () => {
  const item = news.find(({ id }) => id === "2026-12-05-instagram-documentary-reel");
  assert.ok(item);
  assert.equal(news[0], item);
  assert.equal(item.date, "2026-12-05");
  assert.equal(item.source, "https://www.instagram.com/reel/DgkMkuxP5xy/");
  assert.equal(item.sourceLabel, "みりぃ本人のInstagramリールを見る（12月5日）");
  assert.equal(item.activityIds, undefined);
  for (const caption of [
    "私のドキュメンタリー番組風リール見ていってね❓",
    "「この女」",
    "「全国最大級のミスコン ファイナリスト」",
    "「平日は大学生」",
    "「休日はラジオパーソナリティ」",
    "「5時起き、22時帰宅は日課。」",
    "「自分磨きをやめることはない」",
    "「最近では、会う人会う人に目元を褒められるという」",
  ]) {
    assert.ok(item.body.includes(caption), caption);
  }
});
