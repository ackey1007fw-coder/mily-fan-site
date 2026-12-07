/**
 * Photos from Mily's Instagram post about her favorite American dog
 * (2026-12-07). The carousel holds three landscape stills.
 * Intake route: owner-designated post (AGENTS.md media exception) — the
 * owner specified this exact post URL on 2026-12-07 and asked for
 * publication. These images are local, metadata-stripped derivatives.
 * No SNS CDN hotlinks.
 */
const AMERICAN_DOG_INSTAGRAM_URL = "https://www.instagram.com/p/DgpMC-ak1Kb/";

const photos = [
  [
    1,
    "american-dog-hold",
    "車内でシートベルトを着け、ケチャップとマスタードの乗ったアメリカンドックを手前に持つみりぃ",
  ],
  [
    2,
    "american-dog-wink",
    "車内でシートベルトを着け、アメリカンドックを持ちながらウインクするみりぃ",
  ],
  [
    3,
    "american-dog-wink-left",
    "車内でシートベルトを着け、画面左にアメリカンドックを持ちながらウインクするみりぃ",
  ],
] as const;

export const americanDogPhotos = photos.map(([num, slug, alt]) => {
  const id = "mily-b284-" + String(num).padStart(2, "0");
  return {
    id,
    kind: "photo" as const,
    basePath: "/media/gallery/" + id + "-" + slug,
    widths: [480, 960, 1600] as const,
    width: 4032,
    height: 2268,
    alt,
    caption: "大好物のアメリカンドック。2026年12月7日の本人Instagram投稿より。",
    provenance: "sns-post" as const,
    sourceUrl: AMERICAN_DOG_INSTAGRAM_URL,
    sourceDate: "2026-12-07",
    credit: null,
    aspect: "4032 / 2268",
    published: true,
  };
});

export const americanDogNewsImages = americanDogPhotos.map((item) => ({
  kind: "image" as const,
  src: item.basePath + "-1600.jpg",
  srcSet: item.widths
    .map((target) => item.basePath + "-" + target + ".jpg " + Math.min(target, item.width) + "w")
    .join(", "),
  webpSrcSet: item.widths
    .map((target) => item.basePath + "-" + target + ".webp " + Math.min(target, item.width) + "w")
    .join(", "),
  sizes: "(min-width: 640px) 24rem, 100vw",
  width: item.width,
  height: item.height,
  alt: item.alt,
}));
