import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";
import {
  INTRODUCED_ROOMS_CONTEXT_NOTE,
  INTRODUCED_ROOMS_ORDER_NOTE,
  INTRODUCED_ROOMS_PAGE_TITLE,
  INTRODUCED_ROOMS_POSTED_ON,
  INTRODUCED_ROOMS_ROUTE,
  introducedRoomCategories,
  introducedRoomCount,
  introducedRoomsClosing,
  introducedRoomsIntro,
} from "../src/data/introducedRooms.ts";
import { introducedRoomsPageMetadata } from "../src/lib/introducedRoomsMetadata.ts";
import { introducedRoomsUrl, sitemapXml } from "../src/data/site.ts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const source = (relative) => readFileSync(path.join(root, relative), "utf8");

const expectedHeadings = [
  "ミスサー仲間",
  "フレキャン",
  "タレント枠",
  "アナウンサー枠",
  "モデル枠",
  "芸人枠",
  "アイドル枠",
  "ライバー枠",
  "ミュージック枠",
  "クリエイター枠",
  "俳優枠",
];

const expectedFirstAndLast = {
  "ミスサー仲間": [
    "応援大感謝‼️一ノ瀬せりな",
    "超ガチ最終日🔥辻本祐佳🪞🌙#ミスサークル2026",
  ],
  フレキャン: [
    "超ガチ‼️星見ゆめ(ほしみゆめ) #フレキャン2026",
    "田中凛音🪄🎀 #フレキャン2026",
  ],
  タレント枠: [
    "3️⃣🍊抽選願🥺潜り中　ニュージーランドなう🐏🇳🇿みかぽん",
    "ヒロシ君SHOWROOM",
  ],
  アナウンサー枠: [
    "レモン畑🍋レインボークリスタルくま配布中ゆるイベだよーみんな",
    "まこじぃのまこちゃんねる！",
  ],
  モデル枠: [
    "超絶ガチ❤️🔥ことみ🐰💖",
    "かとっちルーム（仮）",
  ],
  芸人枠: [
    "あつこの知らない世界",
    "楽しく愉快で皆さんと癒しを届けたい目標は1000日",
  ],
  アイドル枠: [
    "石上暉亜羅 Kiara's Garden🫖🕊️",
    "KyoKoのボンジュールーム🐰🍓",
  ],
  ライバー枠: [
    "しばらくゆるイベ❣️おひよ湯room321inc",
    "うどんや＃フレキャン2026・ミスサークル2026データ",
  ],
  ミュージック枠: [
    "新！尾花史温🧡♨️",
    "鹿児島出身千葉東京から配信🎤ジャンク浦島🐢🏝️の部屋",
  ],
  クリエイター枠: [
    "👀ぴか🪭ROCK恩🪢縁結びの🪢架け橋🌈ᵕ̈部屋🪭",
    "那丘-SHOWROOMお役立ち情報",
  ],
  俳優枠: [
    "栄田悠真（さかえだゆうま）🐬⚾🩵JUNON応援ありがとう",
    "11月舞台👹秋田の優花子(ゆかこ)🌾",
  ],
};

describe("introduced streaming-friends rooms archive", () => {
  it("keeps みりぃ's 11 categories and 59 rooms in posting order", () => {
    assert.equal(INTRODUCED_ROOMS_POSTED_ON, "2026-12-07");
    assert.equal(introducedRoomCategories.length, 11);
    assert.equal(introducedRoomCount(), 59);
    assert.deepEqual(
      introducedRoomCategories.map(({ heading }) => heading),
      expectedHeadings,
    );
    assert.deepEqual(
      introducedRoomCategories.map(({ rooms }) => rooms.length),
      [13, 6, 8, 4, 6, 4, 3, 5, 3, 2, 5],
    );
    for (const category of introducedRoomCategories) {
      const [first, last] = expectedFirstAndLast[category.heading];
      assert.equal(category.rooms[0].name, first, category.heading);
      assert.equal(category.rooms.at(-1).name, last, category.heading);
    }
  });

  it("keeps room names exact, including full-width spaces and symbols", () => {
    const names = introducedRoomCategories.flatMap(({ rooms }) =>
      rooms.map(({ name }) => name),
    );
    assert.ok(names.includes("3️⃣🍊抽選願🥺潜り中　ニュージーランドなう🐏🇳🇿みかぽん"));
    assert.ok(names.includes("みつな🍯🌷　12/14〜静岡TGC 超ガチ❤️🔥"));
    assert.ok(names.includes("Sophiaのへや.⋆𝜗𝜚"));
    assert.ok(names.includes("白羽 由奈_gio by seju"));
    assert.ok(names.includes("木村虎童（こどー）🐯🎬🇯🇵×🎤@39回ジュノン挑戦中！"));
    assert.ok(names.includes("アプカミ準決勝❤️🔥Rina🧚♀️🫧"));
    assert.equal(
      introducedRoomsIntro[0],
      "下記に貼るのは大好きな配信仲間のリンクです🔗🩵🫧",
    );
    assert.equal(
      introducedRoomsIntro.at(-1),
      "それと同時に、私も頑張りますC(ò_óˇ)🔥",
    );
    assert.equal(introducedRoomsClosing.at(-1), "※順不同です");
  });

  it("stores only SHOWROOM profile URLs with matching room ids and no leftover Slack shortcodes", () => {
    const ids = new Set();
    const urls = new Set();
    const leftover = /:[a-z0-9_+-]+:/;
    const text = [
      ...introducedRoomsIntro,
      ...introducedRoomsClosing,
      ...introducedRoomCategories.flatMap(({ heading, rooms }) => [
        heading,
        ...rooms.map(({ name }) => name),
      ]),
    ].join("\n");
    assert.equal(leftover.test(text), false, text.match(leftover)?.[0]);

    for (const category of introducedRoomCategories) {
      assert.match(category.id, /^[a-z0-9-]+$/);
      for (const room of category.rooms) {
        assert.equal(ids.has(room.id), false, room.id);
        assert.equal(urls.has(room.url), false, room.url);
        ids.add(room.id);
        urls.add(room.url);
        const parsed = new URL(room.url);
        assert.equal(parsed.protocol, "https:");
        assert.equal(parsed.hostname, "www.showroom-live.com");
        assert.equal(parsed.pathname, "/room/profile");
        const roomId = parsed.searchParams.get("room_id");
        assert.match(roomId ?? "", /^\d+$/);
        assert.equal(room.id, `showroom-${roomId}`);
      }
    }
  });

  it("builds a text-only unofficial page reachable from home and LIVE STREAM", () => {
    const page = source("src/IntroducedRoomsPage.tsx");
    const html = source("activities/live/rooms/index.html");
    const gateway = source("src/components/ActivitiesGateway.tsx");
    const livePage = source("src/ActivitiesPage.tsx");
    const entry = source("src/components/IntroducedRoomsEntry.tsx");
    const vite = source("vite.config.ts");
    const metadata = source("src/lib/introducedRoomsMetadata.ts");

    assert.equal(INTRODUCED_ROOMS_ROUTE, "/activities/live/rooms/");
    assert.equal(INTRODUCED_ROOMS_PAGE_TITLE, "みりぃが紹介した配信仲間のルーム集");
    assert.equal(
      INTRODUCED_ROOMS_CONTEXT_NOTE,
      "2026年12月7日、ミスサークル2026終了後に みりぃ が紹介したルーム",
    );
    assert.equal(INTRODUCED_ROOMS_ORDER_NOTE, "※順不同");
    assert.match(page, /INTRODUCED_ROOMS_PAGE_TITLE/);
    assert.match(page, /INTRODUCED_ROOMS_CONTEXT_NOTE/);
    assert.match(page, /INTRODUCED_ROOMS_ORDER_NOTE/);
    assert.match(page, /introducedRoomsIntro/);
    assert.match(page, /introducedRoomCategories/);
    assert.match(page, /introducedRoomsClosing/);
    assert.match(page, /ExternalLink/);
    assert.match(source("src/components/ExternalLink.tsx"), /rel="noopener noreferrer"/);
    assert.doesNotMatch(page, /<img|<picture|<video|<source|poster=/);
    assert.match(page, /ファン運営の非公式ページ/);
    assert.match(page, /本人運営ではありません/);
    assert.doesNotMatch(page, /(?<!非)公式|(?<!非)公認/);
    assert.match(gateway, /INTRODUCED_ROOMS_ROUTE/);
    assert.match(gateway, /INTRODUCED_ROOMS_PAGE_TITLE/);
    assert.match(livePage, /IntroducedRoomsEntry/);
    assert.match(livePage, /配信仲間のルーム集を見る/);
    assert.match(livePage, /INTRODUCED_ROOMS_ROUTE/);
    assert.match(entry, /INTRODUCED_ROOMS_ROUTE/);
    assert.match(html, /__INTRODUCED_ROOMS_CANONICAL__/);
    assert.match(html, /__INTRODUCED_ROOMS_JSON_LD__/);
    assert.match(html, /みりぃ ファンサイト（非公式）/);
    assert.match(vite, /activityLiveRooms: "activities\/live\/rooms\/index\.html"/);
    assert.match(metadata, /ファン制作・非公式ページ/);
    assert.match(introducedRoomsPageMetadata.title, /非公式/);
    assert.match(introducedRoomsPageMetadata.description, /ファン制作・非公式/);
    assert.equal(introducedRoomsPageMetadata.canonical, introducedRoomsUrl());
    assert.match(sitemapXml(), new RegExp(`<loc>${introducedRoomsUrl()}</loc>`));
    assert.match(source("public/sitemap.xml"), /activities\/live\/rooms\//);
  });
});
