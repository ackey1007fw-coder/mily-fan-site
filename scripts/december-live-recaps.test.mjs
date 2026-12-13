import assert from "node:assert/strict";
import test from "node:test";
import { streamRecaps } from "../src/data/streamRecaps.ts";

test("December 1–10 notes keep both same-day sessions and withhold media", () => {
  const slots = [
    "10-night", "09-night", "09-day", "08-night", "06-night", "06-morning", "01-morning",
  ].map(slot => "2026-12-" + slot + "-showroom");
  const notes = streamRecaps.filter(note => slots.includes(note.id));
  assert.deepEqual(notes.map(note => note.id), slots);
  for (const note of notes) {
    assert.ok(note.highlights.length > 0);
    assert.ok(note.highlights.every(h => !h.quote && !h.clip && !h.socialClip));
    assert.ok(!note.gallery && !note.image && !note.singingExcerpts);
    assert.match(note.transcriptionNote, /原音で再確認していません/);
  }
});
