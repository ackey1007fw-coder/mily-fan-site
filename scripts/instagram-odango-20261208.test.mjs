import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { test } from "node:test";
import { media, visibleMedia } from "../src/data/media.ts";
import { news, newsDisplayMedia, sortNewsByDateDesc } from "../src/data/news.ts";
import { odangoNewsImages, odangoPhotos } from "../src/data/odangoPhotos.ts";
import { newsCategoriesOf } from "../src/lib/newsCategories.ts";
import { verifyMedia, verifyNews } from "./content-invariants.mjs";

const NEWS_ID = "2026-12-08-instagram-odango-bag";

test("2026-12-08 お団子ヘア Instagram投稿 — NEWS", () => {
  const matching = news.filter(({ id }) => id === NEWS_ID);
  assert.equal(matching.length, 1, "同じ投稿の記事を重複させない");
  const item = matching[0];

  assert.deepEqual(verifyNews(news), []);
  assert.equal(news[0], item);
  assert.equal(sortNewsByDateDesc(news)[0], item);
  assert.equal(item.date, "2026-12-08");
  // 元投稿のURLは未確認。推測で埋めず、非リンクのラベルだけを出す。
  assert.equal(item.source, undefined);
  assert.equal(item.sourceLabel, "みりぃ本人のInstagram投稿（12月8日）");
  assert.equal(item.activityIds, undefined);
  assert.deepEqual(newsCategoriesOf(item), ["sns"]);
  assert.equal(item.media, odangoNewsImages[0]);
  assert.deepEqual(item.additionalMedia, odangoNewsImages.slice(1));
  assert.deepEqual(newsDisplayMedia(item), odangoNewsImages);
  assert.match(item.title, /お団子/);
  assert.match(item.body, /みりぃ/);
  assert.match(item.body, /久しぶり/);
  assert.match(item.body, /大学1年生/);
  assert.match(item.body, /お団子やバレッタ/);
  assert.match(item.body, /トップ3/);
  assert.match(item.body, /muruaのもこもこバッグ/);
  assert.match(item.body, /Tops・bag：murua_official、denim：zara、shoes：aland_jp/);
  assert.match(item.body, /写真6点/);
  assert.doesNotMatch(item.title, /公式|公認|本人運営/);
  assert.doesNotMatch(item.body, /公式|公認|本人運営/);
  assert.doesNotMatch(item.body, /ミリー|みりい/);
  assert.doesNotMatch(`${item.title}\n${item.body}`, /Millie|Milley/);
  assert.doesNotMatch(JSON.stringify(item), /cdninstagram\.com|scontent|instagram\.com\/p\//);
});

test("2026-12-08 お団子ヘア Instagram投稿 — Gallery", () => {
  assert.deepEqual(verifyMedia(media), []);
  assert.equal(odangoPhotos.length, 6);
  assert.deepEqual(
    odangoPhotos.map(({ id }) => id),
    ["mily-b285-01", "mily-b285-02", "mily-b285-03", "mily-b285-04", "mily-b285-05", "mily-b285-06"],
  );

  for (const item of odangoPhotos) {
    assert.equal(item.kind, "photo");
    assert.equal(item.provenance, "owner-provided");
    assert.equal(item.sourceUrl, null);
    assert.equal(item.sourceDate, "2026-12-08");
    assert.equal(item.credit, null);
    assert.equal(item.published, true);
    assert.equal(item.width, 1620);
    assert.equal(item.height, 2160);
    assert.equal(item.aspect, "1620 / 2160");
    assert.equal(visibleMedia(media).includes(item), true);
    assert.ok(media.includes(item));
  }
  assert.equal(media.filter(({ id }) => id.startsWith("mily-b285-")).length, 6);
});

test("public media matches the built derivatives", async () => {
  for (const [src, bytes, hash] of [
    ["/media/gallery/mily-b285-01-odango-standing-480.jpg", 49683, "25858f3123dec2c9ceb3f41baedc204f9c3ee67e4492ed319efb5475c07924cc"],
    ["/media/gallery/mily-b285-01-odango-standing-480.webp", 39032, "5fa51f44942a50df0d478f5c2d8f96f8c8ec34b593bccbfb5cf5fa8a871bc0d2"],
    ["/media/gallery/mily-b285-01-odango-standing-960.jpg", 173500, "966171345aebdf376ed6c1b17a10cc7f891ace1250b1c6e285fd5309018bd371"],
    ["/media/gallery/mily-b285-01-odango-standing-960.webp", 119104, "a14a1202f505a7966cf0d4c01c86b88b7e14de7ce4ca9ba9f797c39f3c2be8c1"],
    ["/media/gallery/mily-b285-01-odango-standing-1600.jpg", 374637, "93ee00d6639bb48354c6419a18c58cc879b3b417083995e4c03e8f0c259ccb5a"],
    ["/media/gallery/mily-b285-01-odango-standing-1600.webp", 228510, "34a3cdd98e638adeb4a96d213848a03f93730f5fc38a2e138a706aec145601eb"],
    ["/media/gallery/mily-b285-02-bag-lean-480.jpg", 46029, "58bb2d12204931b7fa158aa0ec95586e78d96aee4088e9d62ef680e97cfd9787"],
    ["/media/gallery/mily-b285-02-bag-lean-480.webp", 32188, "41ad24c6d6f1b38d7fe314ab52be10e3d2d23975ae5ed06c209dd2bffeaacd89"],
    ["/media/gallery/mily-b285-02-bag-lean-960.jpg", 149137, "f153611a785a8a33ba175d8254dc7a9e99c84ee6b1d0125b9c4be3d52d7ce235"],
    ["/media/gallery/mily-b285-02-bag-lean-960.webp", 90152, "2c7c88394491178c97a0ea218f4abd2b2d9a492ae54ab7f4b6cd351745df2b7e"],
    ["/media/gallery/mily-b285-02-bag-lean-1600.jpg", 316789, "1310d1df221c0b7e6fabdc958c4199f35ec40a36f31c2016ccbba9955ef4185e"],
    ["/media/gallery/mily-b285-02-bag-lean-1600.webp", 170674, "250e15d89e37f49635ce2bc3cb033510c514dc3a5f5651b18757e84a5fdc1c8e"],
    ["/media/gallery/mily-b285-03-bag-side-480.jpg", 42963, "5356ee67952dfc32699a026c69aabf4f25585695945b322beb1760a17700b9c3"],
    ["/media/gallery/mily-b285-03-bag-side-480.webp", 28298, "de45754385eabbc667a58c7962215d8fe176110819a984824855bfb0209519bf"],
    ["/media/gallery/mily-b285-03-bag-side-960.jpg", 132919, "6e3aec1c7138c836e685f700979e7337f2ea68887d8bfe1c625e7e596ab7aafa"],
    ["/media/gallery/mily-b285-03-bag-side-960.webp", 75700, "b836fc9ed0cbbae6859c53cc12f98e2e73fd3d61864b6a23130a13c01f145eb7"],
    ["/media/gallery/mily-b285-03-bag-side-1600.jpg", 278911, "93ab8cfd489193cd6833c7b980c7a118a68aec79edb07a103345de71aef4c34b"],
    ["/media/gallery/mily-b285-03-bag-side-1600.webp", 142614, "7e4f131c96815f5d56555872623fc563f360a0f463a3019eddf5305b6667c67f"],
    ["/media/gallery/mily-b285-04-closeup-480.jpg", 44164, "04c8b527fe3910d656c99abebe872a19ece4700bdb379622f3363bd71ca0ab20"],
    ["/media/gallery/mily-b285-04-closeup-480.webp", 28318, "bfcf1c8246954ee0600e637d1cd7ae90f7be270eed459f275a724949e6b1069a"],
    ["/media/gallery/mily-b285-04-closeup-960.jpg", 130338, "d536f069833f853de22f46dd0456f8bb5202c4989313acf2b2c41945e262694c"],
    ["/media/gallery/mily-b285-04-closeup-960.webp", 69988, "7772deee0fb69e9a3d37eb8d4d850c3fe033a3538af89c1e13e1568e034d22ed"],
    ["/media/gallery/mily-b285-04-closeup-1600.jpg", 269644, "a32c79e62865974739c2a7e5060453bff1ffd53968570c300349f5f4077459d2"],
    ["/media/gallery/mily-b285-04-closeup-1600.webp", 134134, "c1d9a54bcacf45ec9a6d11a2cf5799c0ea913cca77a1c6d3a01bdf320bf5fcee"],
    ["/media/gallery/mily-b285-05-hand-hair-480.jpg", 49513, "8e962dfc4270a08c29fd080dd7f46610164f49c6765642f03d435638edbcd0d0"],
    ["/media/gallery/mily-b285-05-hand-hair-480.webp", 39836, "5103c5cccb96d0704831b7a588b3033f15f2a4667d149a48c0c632ddbce51ec6"],
    ["/media/gallery/mily-b285-05-hand-hair-960.jpg", 173207, "e9cac1e4958f428079b65b4daa60511c4017489944164491a89ed7f082d33feb"],
    ["/media/gallery/mily-b285-05-hand-hair-960.webp", 124094, "884f3e6e5fd3095adbabc05acdee3edfd6002ef880e622120e37895c0b0fc69f"],
    ["/media/gallery/mily-b285-05-hand-hair-1600.jpg", 374890, "3655364d9bf920820e29d28ed6e0b7e94aa2cf738f96de6a34101460c11117d3"],
    ["/media/gallery/mily-b285-05-hand-hair-1600.webp", 233878, "4aaaf2cddd9b26616d381a20fa52c7a7f4cc3f0400dd039dafc5744624e7b7b4"],
    ["/media/gallery/mily-b285-06-pocket-pose-480.jpg", 50036, "0ec03d69018f2b89b50ba1bb87cda52526e4d7495d407e980fb066642b7a8199"],
    ["/media/gallery/mily-b285-06-pocket-pose-480.webp", 40120, "c9c573a935499dc0de182f24a564dd9ec27cf7ed7d8c70b5c286a9c1127e4218"],
    ["/media/gallery/mily-b285-06-pocket-pose-960.jpg", 172909, "c100690295b6c2eebb59dd84bbd22730eb49648e913eff7ed1b2910f768c3616"],
    ["/media/gallery/mily-b285-06-pocket-pose-960.webp", 121210, "a8cdc516fad2e6d27537dd0b9ff7fdb8408fc16a650e52aa5d8d828f327229a4"],
    ["/media/gallery/mily-b285-06-pocket-pose-1600.jpg", 371516, "5c51341f9edd7fe37b951b84618753bef19585b1af57e70e0d7d317194cebfb1"],
    ["/media/gallery/mily-b285-06-pocket-pose-1600.webp", 235092, "80fdb154b0d58fd3d0dd30cbfc6e65e64b27c5d278491d89d4337d09f60c6c30"],
  ]) {
    const data = await readFile(new URL(`../public${src}`, import.meta.url));
    assert.equal(data.length, bytes, src);
    assert.equal(createHash("sha256").update(data).digest("hex"), hash, src);
  }
});
