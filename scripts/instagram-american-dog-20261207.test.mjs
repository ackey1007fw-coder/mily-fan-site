import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { existsSync } from "node:fs";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import { media, visibleMedia } from "../src/data/media.ts";
import { news, newsDisplayMedia, sortNewsByDateDesc } from "../src/data/news.ts";
import {
  americanDogNewsImages,
  americanDogPhotos,
} from "../src/data/americanDogPhotos.ts";
import { newsCategoriesOf } from "../src/lib/newsCategories.ts";
import { verifyMedia, verifyNews } from "./content-invariants.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const POST_URL = "https://www.instagram.com/p/DgpMC-ak1Kb/";
const NEWS_ID = "2026-12-07-instagram-american-dog";

test("american dog NEWS shares the confirmed details", () => {
  const matching = news.filter(({ id }) => id === NEWS_ID);
  assert.equal(matching.length, 1, "同じ投稿の記事を重複させない");
  const item = matching[0];
  assert.equal(news[0], item);
  assert.equal(sortNewsByDateDesc(news)[0], item);
  assert.equal(item.date, "2026-12-07");
  assert.equal(item.sameDayOrder, 1913);
  assert.equal(item.activityIds, undefined);
  assert.deepEqual(newsCategoriesOf(item), ["sns"]);
  assert.equal(item.title, "大好物アメリカンドック🍗🌭");
  assert.equal(item.source, POST_URL);
  assert.equal(item.sourceLabel, "みりぃ本人のInstagram投稿を見る（12月7日）");
  assert.match(item.body, /19:13/);
  assert.match(item.body, /アメリカンドック/);
  assert.match(item.body, /雨に降られて/);
  assert.match(item.body, /元気になった/);
  assert.match(item.body, /みんなの大好物/);
  assert.match(item.body, /写真3点/);
  assert.doesNotMatch(item.body, /公式|公認|本人運営/);
  assert.doesNotMatch(item.body, /ミリー|みりい|Millie|Milley/);
  assert.equal(item.media, americanDogNewsImages[0]);
  assert.deepEqual(item.additionalMedia, [
    americanDogNewsImages[1],
    americanDogNewsImages[2],
  ]);
  const shown = newsDisplayMedia(item);
  assert.equal(shown.length, 3);
  assert.deepEqual(
    shown.map((entry) => entry.kind),
    ["image", "image", "image"],
  );
  for (const entry of shown) {
    assert.match(entry.src, /^\/media\/gallery\/mily-b284-/);
    assert.doesNotMatch(entry.src, /cdninstagram|scontent|instagram\.com\/.+jpg/);
  }
  assert.deepEqual(verifyNews([item]), []);
});

test("american dog photos are published in the Gallery with the post as source", () => {
  assert.deepEqual(verifyMedia(media), []);
  assert.deepEqual(
    americanDogPhotos.map(({ id }) => id),
    ["mily-b284-01", "mily-b284-02", "mily-b284-03"],
  );
  for (const photo of americanDogPhotos) {
    assert.equal(photo.kind, "photo");
    assert.equal(photo.published, true);
    assert.equal(photo.provenance, "sns-post");
    assert.equal(photo.sourceUrl, POST_URL);
    assert.equal(photo.sourceDate, "2026-12-07");
    assert.equal(photo.credit, null);
    assert.equal(photo.width, 4032);
    assert.equal(photo.height, 2268);
    assert.equal(photo.aspect, "4032 / 2268");
    assert.ok(media.includes(photo));
    assert.equal(visibleMedia(media).includes(photo), true);
    for (const width of photo.widths) {
      for (const format of ["jpg", "webp"]) {
        const file = path.join(
          root,
          "public",
          `${photo.basePath}-${width}.${format}`.replace(/^\//, ""),
        );
        assert.ok(existsSync(file), `derivative exists: ${file}`);
      }
    }
  }
});

test("public media matches the provided files", async () => {
  for (const [src, bytes, hash] of [
    ["/media/gallery/mily-b284-01-american-dog-hold-1600.jpg", 249693, "ddc7f98ee61076ef3b7ea7edf43ff9464516e9e27dcc93a14ae1d981a026e7b9"],
    ["/media/gallery/mily-b284-01-american-dog-hold-1600.webp", 244958, "907e01a198209f0931ba13f47e96e2083ce7e968af3c2bbdd6bf94d8da061551"],
    ["/media/gallery/mily-b284-01-american-dog-hold-480.jpg", 21118, "8f8f9a888b7c5a77eeb18baebd09893bfc06dde13e3a20a1135f364887ce37d5"],
    ["/media/gallery/mily-b284-01-american-dog-hold-480.webp", 17814, "7da5c6917b4124503c2c117409aa634c32d11c2716d55bbd9e89b1f4cd1852ea"],
    ["/media/gallery/mily-b284-01-american-dog-hold-960.jpg", 87641, "5283b30a1a3f5d383f6dce33fe6994ea196940a69913739129106360a1a6d469"],
    ["/media/gallery/mily-b284-01-american-dog-hold-960.webp", 84414, "03a748f2b8f105ca0372fa57ca530f7d75faee84e1b2278c5bf2feb65d62c21c"],
    ["/media/gallery/mily-b284-02-american-dog-wink-1600.jpg", 152147, "a5e4f40a4247df2bf173d113ea76b40671d88a8602f1cf9c0d3b13e067c28a69"],
    ["/media/gallery/mily-b284-02-american-dog-wink-1600.webp", 106374, "227e651931cef975df11ede226f3c4e04b236e456b9665299c7bab24fde5d0b0"],
    ["/media/gallery/mily-b284-02-american-dog-wink-480.jpg", 18460, "2891771d48613c1b3d5ee43e629825a48d49bd4dd7e1a41e1b3480f227b78dce"],
    ["/media/gallery/mily-b284-02-american-dog-wink-480.webp", 12336, "2c5a99b987cfb3f3b038b308363c72e41de6bd863ff3282c0a8a96ca83cddf81"],
    ["/media/gallery/mily-b284-02-american-dog-wink-960.jpg", 59319, "780f42fd965fba698a42fe2fd35860413f426cb7edacc1c8dc3834affd3ed750"],
    ["/media/gallery/mily-b284-02-american-dog-wink-960.webp", 42764, "6d2880204bcd8d7c7018da50774e5a66be4bb5071d35e06aa7387de5334377ac"],
    ["/media/gallery/mily-b284-03-american-dog-wink-left-1600.jpg", 238341, "a3b054d6dc8d3df0c86e063f5c9063e32bd9cc3f1d88dc65aecbf7bc9701bcf6"],
    ["/media/gallery/mily-b284-03-american-dog-wink-left-1600.webp", 231048, "49696417609588e0b66337679b8436ca202de5eb6324e96b3c155ecc6abd5721"],
    ["/media/gallery/mily-b284-03-american-dog-wink-left-480.jpg", 21374, "60a77b0115dedfe06f9d7379cd087709f146a3be4487554b1d7cd67aeea3d844"],
    ["/media/gallery/mily-b284-03-american-dog-wink-left-480.webp", 17520, "6780655d21c1f9ce8867aebff9b99412ae9dd04f8ea79802b442d6bad492ba41"],
    ["/media/gallery/mily-b284-03-american-dog-wink-left-960.jpg", 86509, "ba4bc7ed12f6b6fab7394c0119a122e763b5f0ff58d97310dca17b834812877d"],
    ["/media/gallery/mily-b284-03-american-dog-wink-left-960.webp", 82974, "5ec69688b1773a1c06feefc8d3577cf8ee568ecbb3c6a17dbd40d73f8aba46f5"],
  ]) {
    const data = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(data.length, bytes, src);
    assert.equal(createHash("sha256").update(data).digest("hex"), hash, src);
  }
});
