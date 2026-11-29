/**
 * Studio photos from the official Instagram Story of the FM radio programme
 * 『湘南シーサイドサークル』（@seasidecircle）on 2026-11-29, the day of the
 * broadcast with the talk theme 【若気の至り】.
 * Intake route: owner-provided — the owner supplied a video of the story and
 * asked for publication of both frames; each published image is a clean full
 * frame of that video (no viewer UI), kept outside the repo as the provenance
 * master and converted with metadata stripped.
 * Story share URLs are temporary, so per the repo Story rules no URL is
 * recorded here; the display source is the non-link Story label.
 */
const photos = [
  {
    num: 1,
    slug: "seasidecircle-studio",
    alt: "『湘南シーサイドサークル』のスタジオで撮られた1枚。手前に2人、奥にもう1人が写り、「こちらからお聴きいただけます」「FM85.6Mhz 湘南マジックウェイブ 湘南シーサイドサークル」「本日のテーマ【若気の至り】」の文字が添えられている",
    caption:
      "2026年11月29日、番組公式Instagram Storyで紹介された『湘南シーサイドサークル』のスタジオ写真。本日のテーマは【若気の至り】。",
  },
  {
    num: 2,
    slug: "seasidecircle-bear-filter",
    alt: "ヘッドホンをつけてスタジオのマイクの前にいる1人に、くま耳のフィルターをかけた写真。「メールはこちらからお送りいただけます」の文字が添えられている",
    caption:
      "2026年11月29日、番組公式Instagram Storyで紹介された『湘南シーサイドサークル』のスタジオからの1コマ。メールの送り先を案内する文字入り。",
  },
] as const;

export const seasideStudioStoryPhotos = photos.map(({ num, slug, alt, caption }) => {
  const id = "mily-b283-" + String(num).padStart(2, "0");
  return {
    id,
    kind: "photo" as const,
    basePath: "/media/gallery/" + id + "-20261129-" + slug,
    widths: [480, 960, 1600] as const,
    width: 720,
    height: 1280,
    alt,
    caption,
    provenance: "owner-provided" as const,
    sourceUrl: null,
    sourceDate: "2026-11-29",
    credit: null,
    aspect: "720 / 1280",
    published: true,
  };
});

export const seasideStudioStoryNewsImages = seasideStudioStoryPhotos.map((photo) => ({
  kind: "image" as const,
  src: photo.basePath + "-1600.jpg",
  srcSet: photo.widths
    .map((target) => photo.basePath + "-" + target + ".jpg " + Math.min(target, photo.width) + "w")
    .join(", "),
  webpSrcSet: photo.widths
    .map((target) => photo.basePath + "-" + target + ".webp " + Math.min(target, photo.width) + "w")
    .join(", "),
  sizes: "(min-width: 640px) 24rem, 100vw",
  width: photo.width,
  height: photo.height,
  alt: photo.alt,
}));
