import assert from "node:assert/strict";
import { test } from "node:test";
import { news } from "../src/data/news.ts";

test("12/5 documentary-style reel NEWS keeps the confirmed details", () => {
  const item = news.find(({ id }) => id === "2026-12-05-instagram-documentary-reel");
  assert.ok(item);
  assert.equal(news[4], item);
  assert.equal(item.date, "2026-12-05");
  assert.equal(item.source, "https://www.instagram.com/reel/DgkMkuxP5xy/");
  assert.equal(item.sourceLabel, "みりぃ本人のInstagramリールを見る（12月5日）");
  assert.equal(item.activityIds, undefined);
  assert.match(item.title, /PR/);
  assert.match(item.body, /ドキュメンタリー番組風/);
  assert.match(item.body, /まつ毛ケア/);
  assert.match(item.body, /本人のInstagram/);
  assert.doesNotMatch(item.body, /(?:起き、|帰宅|夜の車内)/);
});
