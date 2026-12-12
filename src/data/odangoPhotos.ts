/**
 * Photos from Mily's Instagram post of 2026-12-08 (hair up in a bun, plus a
 * fluffy murua bag). The carousel holds six photos, shown here in post order.
 * Intake route: owner-provided — the owner saved the six photos to their
 * personal Drive and asked for publication. The original post URL has not
 * been verified yet, so no URL is recorded (sourceUrl: null); the display
 * source is the non-link post label. Fill in the URL once it is confirmed.
 * These images are local, metadata-stripped derivatives. No SNS CDN hotlinks.
 */
const photos = [
  [
    "odango-standing",
    "木の壁の前で、髪をお団子にして立つみりぃ。ダークグリーンのトップスにデニムで、片手をポケットに入れている",
  ],
  [
    "bag-lean",
    "壁にもたれ、もこもことしたバッグを肩から下げて振り向くみりぃ",
  ],
  [
    "bag-side",
    "もこもこのバッグを前に持ち、横を向いて視線を送るみりぃ",
  ],
  [
    "closeup",
    "うつむき加減で、バッグの肩ひもをかけて立つみりぃの上半身",
  ],
  [
    "hand-hair",
    "片手を髪に添え、木の壁の前に立つみりぃの全身",
  ],
  [
    "pocket-pose",
    "両手をポケットに入れ、正面を向いて立つみりぃの全身",
  ],
] as const;

export const odangoPhotos = photos.map(([slug, alt], index) => {
  const id = "mily-b285-" + String(index + 1).padStart(2, "0");
  return {
    id,
    kind: "photo" as const,
    basePath: "/media/gallery/" + id + "-" + slug,
    widths: [480, 960, 1600] as const,
    width: 1620,
    height: 2160,
    alt,
    caption: "お団子ヘアともこもこバッグ。2026年12月8日の本人Instagram投稿より。",
    provenance: "owner-provided" as const,
    sourceUrl: null,
    sourceDate: "2026-12-08",
    credit: null,
    aspect: "1620 / 2160",
    published: true,
  };
});

export const odangoNewsImages = odangoPhotos.map((item) => ({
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
