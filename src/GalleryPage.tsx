import { ArchiveShell } from "./components/ArchiveShell";
import { Gallery } from "./components/Gallery";
import { radioFanroomAftershowPhoto } from "./data/radioFanroomAftershowPhoto.ts";
import { GALLERY_ARCHIVE_INITIAL } from "./lib/homePortal";

export default function GalleryPage() {
  return (
    <ArchiveShell
      eyebrow="Gallery"
      title="ギャラリー"
      description="みりぃさんの確認済みの写真と動画です。"
    >
      <div className="mx-auto max-w-3xl px-4 sm:px-0">
        <figure
          id="final-thanks"
          className="grid scroll-mt-24 items-center gap-6 rounded-2xl border border-sage/15 bg-paper-card p-4 shadow-card sm:grid-cols-[42%_1fr] sm:gap-8 sm:p-6"
        >
          <video
            src="/media/gallery/mily-final-thanks-story.mp4"
            poster="/media/gallery/mily-final-thanks-story-poster.jpg"
            width={720}
            height={1280}
            controls
            playsInline
            preload="none"
            aria-label="白いウェディングドレス姿のみりぃさんと、応援への感謝を綴ったInstagramストーリー。音楽付き"
            className="mx-auto w-full max-w-sm rounded-xl"
          />
          <figcaption className="px-1 pb-2 sm:p-0">
            <p className="text-xs font-semibold tracking-widest text-sage-deep">
              MISS CIRCLE CONTEST 2026
            </p>
            <h2 className="mt-3 text-2xl font-bold leading-snug">白と青のペンライト</h2>
            <p className="mt-4 text-sm leading-7">
              表彰式を終えたみりぃさんが、客席で揺れる白と青のペンライトが嬉しかったこと、悔しさが残ること、そして応援してくれた皆さんへの感謝を綴りました。
            </p>
            <p className="mt-3 text-xs text-ink-muted">三橋莉子さんのInstagramストーリーより</p>
            <div className="mt-6 border-t border-sage/20 pt-5">
              <p className="text-xs font-semibold text-sage-deep">あっきーから、みりぃへ</p>
              <p className="mt-2 leading-8">
                白と青の光、ちゃんと届いてたんだね。そう教えてくれてありがとう。白いドレス姿、とてもきれいだったよ。これからも、みりぃが次に何を見せてくれるのか楽しみにしてるね。
              </p>
            </div>
          </figcaption>
        </figure>
      </div>
      <figure className="mx-4 mt-6 overflow-hidden rounded-2xl border border-sage/15 bg-paper-card shadow-card sm:mx-0">
        <a
          href={`${radioFanroomAftershowPhoto.basePath}-1000.jpg`}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="10月11日のラジオ終了後に投稿された2ショット写真を拡大"
          className="block cursor-zoom-in"
        >
          <picture>
            <source type="image/webp" srcSet={radioFanroomAftershowPhoto.widths.map(width => `${radioFanroomAftershowPhoto.basePath}-${width}.webp ${width}w`).join(", ")} sizes="(min-width: 640px) 42rem, 100vw" />
            <img
              src={`${radioFanroomAftershowPhoto.basePath}-1000.jpg`}
              srcSet={radioFanroomAftershowPhoto.widths.map(width => `${radioFanroomAftershowPhoto.basePath}-${width}.jpg ${width}w`).join(", ")}
              sizes="(min-width: 640px) 42rem, 100vw"
              width={radioFanroomAftershowPhoto.width}
              height={radioFanroomAftershowPhoto.height}
              alt={radioFanroomAftershowPhoto.alt}
              loading="lazy"
              decoding="async"
              className="w-full object-contain"
            />
          </picture>
        </a>
        <figcaption className="px-5 py-3 text-sm leading-7 text-ink-muted">{radioFanroomAftershowPhoto.caption}</figcaption>
      </figure>
      <Gallery
        initialVisible={GALLERY_ARCHIVE_INITIAL}
        showArchiveCta={false}
        showIntro={false}
      />
    </ArchiveShell>
  );
}
