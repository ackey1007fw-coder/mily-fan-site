import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { news, sortNewsByDateDesc } from "../src/data/news.ts";
import { newsCategoriesOf } from "../src/lib/newsCategories.ts";
import { verifyNews } from "./content-invariants.mjs";

const NEWS_ID = "2026-12-07-youtube-mily-diary";
const YOUTUBE_URL = "https://www.youtube.com/watch?v=iK8vIR2VCk8";
const VIDEO_ID = "iK8vIR2VCk8";
const read = (path) => readFile(new URL(`../${path}`, import.meta.url), "utf8");

test("12/7 Mily日記 NEWS keeps the confirmed YouTube details", () => {
  const item = news.find(({ id }) => id === NEWS_ID);
  assert.ok(item);
  assert.equal(news[1], item);
  assert.equal(sortNewsByDateDesc(news)[1], item);
  assert.equal(item.date, "2026-12-07");
  assert.deepEqual(item.activityIds, ["miss-circle"]);
  assert.deepEqual(newsCategoriesOf(item), ["contest"]);
  assert.equal(item.source, YOUTUBE_URL);
  assert.equal(item.sourceLabel, "ファン応援アーカイブのYouTubeで見る（12月7日）");
  assert.deepEqual(item.youtubeEmbed, {
    videoId: VIDEO_ID,
    sourceUrl: YOUTUBE_URL,
    alt: "ミスサークル2026最終日にみりぃが見せてくれた手書き『Mily日記』のフル版",
  });
  assert.equal(item.media, undefined);
  assert.equal(item.additionalMedia, undefined);
  assert.equal(item.xEmbed, undefined);
  assert.match(item.title, /Mily日記/);
  assert.match(item.body, /みりぃ/);
  assert.match(item.body, /手書き/);
  assert.match(item.body, /最終枠/);
  assert.match(item.body, /12月6日/);
  assert.match(item.body, /12月7日/);
  assert.match(item.body, /ファン応援アーカイブ/);
  assert.doesNotMatch(item.title, /公式|公認|本人運営/);
  assert.doesNotMatch(item.body, /公式|公認|本人運営/);
  assert.doesNotMatch(item.body, /\d+位|ランキング|順位/);
  assert.doesNotMatch(item.body, /ミリー|みりい/);
  assert.doesNotMatch(`${item.title}\n${item.body}`, /Millie|Milley/);
  assert.deepEqual(verifyNews([item]), []);
});

test("Mily日記 NEWS embeds YouTube without copying files or hotlinking thumbnails", async () => {
  const latest = await read("src/components/Latest.tsx");
  const card = await read("src/components/YouTubeEmbedCard.tsx");
  const newsSource = await read("src/data/news.ts");
  assert.match(latest, /<YouTubeEmbedCard embed=\{item\.youtubeEmbed\} \/>/);
  assert.doesNotMatch(latest, /<iframe/);
  assert.match(card, /www\.youtube-nocookie\.com\/embed\/\$\{embed\.videoId\}/);
  assert.match(card, /playsinline=1&rel=0/);
  assert.doesNotMatch(card, /autoplay/);
  assert.match(card, /href=\{embed\.sourceUrl\}/);
  assert.match(card, /YouTubeで見る/);
  assert.doesNotMatch(card, /i\.ytimg\.com|img\.youtube\.com/);
  assert.doesNotMatch(newsSource, /\/media\/.*iK8vIR2VCk8/);
  assert.doesNotMatch(newsSource, /i\.ytimg\.com/);
});
