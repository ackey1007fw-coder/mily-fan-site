import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { links } from "../src/data/links.ts";
import { media } from "../src/data/media.ts";
import { news, newsDisplayMedia } from "../src/data/news.ts";
import { radioProgram } from "../src/data/radio.ts";
import {
  seasideStudioStoryNewsImages,
  seasideStudioStoryPhotos,
} from "../src/data/seasideStudioStoryPhoto.ts";

test("11/29 studio story NEWS shares the confirmed details", () => {
  const item = news.find(({ id }) => id === "2026-11-29-radio-seasidecircle-studio-story");
  assert.ok(item);
  assert.equal(news[0], item);
  assert.equal(item.date, "2026-11-29");
  assert.deepEqual(item.activityIds, ["radio"]);
  assert.match(item.body, /若気の至り/);
  assert.match(item.body, /こちらからお聴きいただけます/);
  assert.match(item.body, /メールはこちらからお送りいただけます/);
  assert.match(item.body, /写真2点/);
  // Story share URLs are temporary: non-link label only, no Story URL anywhere.
  assert.equal(item.source, undefined);
  assert.equal(item.sourceLabel, "湘南シーサイドサークル公式Instagram Story（11月29日）");
  assert.doesNotMatch(JSON.stringify(item), /instagram\.com\/stories/);
  assert.deepEqual(item.additionalSources, [
    { label: "FM公式の番組情報", url: radioProgram.programUrl },
  ]);
  assert.equal(item.relatedUrl, radioProgram.listenUrl);
  const instagram = links.find(({ id }) => id === "fm-smw-ssc-instagram");
  assert.ok(instagram);
  assert.ok(item.additionalCtas?.some(({ url }) => url === instagram.url));
  assert.deepEqual(newsDisplayMedia(item), seasideStudioStoryNewsImages);
});

test("11/29 studio story photos are published in the Gallery without a source URL", () => {
  assert.deepEqual(seasideStudioStoryPhotos.map(({ id }) => id), ["mily-b283-01", "mily-b283-02"]);
  for (const photo of seasideStudioStoryPhotos) {
    assert.equal(photo.published, true);
    assert.equal(photo.provenance, "owner-provided");
    assert.equal(photo.sourceUrl, null);
    assert.equal(photo.sourceDate, "2026-11-29");
    assert.equal(photo.aspect, "720 / 1280");
    assert.ok(media.includes(photo));
  }
  assert.equal(media.filter(({ id }) => id.startsWith("mily-b283-")).length, 2);
});

test("public media matches the built derivatives", async () => {
  for (const [src, bytes, hash] of [
    ["/media/gallery/mily-b283-01-20261129-seasidecircle-studio-1600.jpg", 128430, "c8142470c2dc6bdf16eabcd0cc07e67042f612745462ea55fc128292936ac718"],
    ["/media/gallery/mily-b283-01-20261129-seasidecircle-studio-1600.webp", 86064, "f42118baea09367d1651ac67c5560c827e785f6d4428e6d5c5d8f19fd7f27aa0"],
    ["/media/gallery/mily-b283-01-20261129-seasidecircle-studio-480.jpg", 69635, "c5c1072c2592ff741a0594d0a116b484d32b008013427004b464c9a3a248a4ea"],
    ["/media/gallery/mily-b283-01-20261129-seasidecircle-studio-480.webp", 51748, "0de4b21e6a1447bcd679c99c45775027b44f7af331ed0262e3a348d6b8db5878"],
    ["/media/gallery/mily-b283-01-20261129-seasidecircle-studio-960.jpg", 128430, "c8142470c2dc6bdf16eabcd0cc07e67042f612745462ea55fc128292936ac718"],
    ["/media/gallery/mily-b283-01-20261129-seasidecircle-studio-960.webp", 86064, "f42118baea09367d1651ac67c5560c827e785f6d4428e6d5c5d8f19fd7f27aa0"],
    ["/media/gallery/mily-b283-02-20261129-seasidecircle-bear-filter-1600.jpg", 82276, "1c65e0e693d75ee9d3eb232ff519c5680b79930aec9224a702b56edc7a989f04"],
    ["/media/gallery/mily-b283-02-20261129-seasidecircle-bear-filter-1600.webp", 48732, "e2f713b9c16707928f88b6d8d3950409a3ceb701607155db6a1c9c28a78b0362"],
    ["/media/gallery/mily-b283-02-20261129-seasidecircle-bear-filter-480.jpg", 46582, "213d5f6888e6c38e97b19bf2d462f81e681e5258d562a4ab834dafb9a93e43bb"],
    ["/media/gallery/mily-b283-02-20261129-seasidecircle-bear-filter-480.webp", 30368, "d07f9e2537e9e5e2932e6b98655b776bd30ada5fb8ffae0d02e4409655e84357"],
    ["/media/gallery/mily-b283-02-20261129-seasidecircle-bear-filter-960.jpg", 82276, "1c65e0e693d75ee9d3eb232ff519c5680b79930aec9224a702b56edc7a989f04"],
    ["/media/gallery/mily-b283-02-20261129-seasidecircle-bear-filter-960.webp", 48732, "e2f713b9c16707928f88b6d8d3950409a3ceb701607155db6a1c9c28a78b0362"],
  ]) {
    const data = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(data.length, bytes, src);
    assert.equal(createHash("sha256").update(data).digest("hex"), hash, src);
  }
});
