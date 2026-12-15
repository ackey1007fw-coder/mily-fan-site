import test from "node:test";
import assert from "node:assert/strict";
import { statSync } from "node:fs";
import { streamRecaps } from "../src/data/streamRecaps.ts";

test("December night highlights have seven short videos with individual posters", () => {
  const entries = streamRecaps.filter(r => ["2026-12-14-night","2026-12-13-night"].includes(r.id));
  assert.deepEqual(entries.map(r => r.date), ["2026-12-14", "2026-12-13"]);
  assert.deepEqual(entries.map(r => r.highlights.length), [3,4]);
  const assets = new Set();
  for (const { clip, timestamp } of entries.flatMap(r => r.highlights)) {
    assert.equal(clip.sourceTimestamp, timestamp);
    assert.deepEqual([clip.width, clip.height], [640,360]);
    assert.ok(clip.durationSeconds > 0 && clip.durationSeconds < 40);
    for (const file of [clip.src, clip.poster]) {
      assert.ok(statSync("public" + file).size > 0);
      assets.add(file);
    }
  }
  assert.equal(assets.size, 14);
});
