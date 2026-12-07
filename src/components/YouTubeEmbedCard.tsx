import { useEffect, useRef, useState } from "react";
import type { NewsYouTubeEmbed } from "../data/news";
import { ExternalLink } from "./ExternalLink";

/**
 * NEWS-only official YouTube player.
 * Uses the public video id, not downloaded bytes or a YouTube CDN thumbnail.
 * Click-to-load keeps YouTube off the page until the viewer asks, matching Radio talk clips.
 * The link remains usable when an iframe is blocked or fails to load.
 */
export function YouTubeEmbedCard({ embed }: { embed: NewsYouTubeEmbed }) {
  const [showPlayer, setShowPlayer] = useState(false);
  const playerRef = useRef<HTMLIFrameElement>(null);
  useEffect(() => {
    if (showPlayer) playerRef.current?.focus();
  }, [showPlayer]);

  return (
    <div className="mx-auto mt-4 w-full overflow-hidden rounded-xl border border-sage/15 bg-sage-soft">
      <div className="aspect-video overflow-hidden bg-ink/95">
        {showPlayer ? (
          <iframe
            ref={playerRef}
            src={`https://www.youtube-nocookie.com/embed/${embed.videoId}?playsinline=1&rel=0`}
            title={embed.alt}
            className="h-full w-full border-0"
            referrerPolicy="strict-origin-when-cross-origin"
            allow="encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : (
          <button
            type="button"
            onClick={() => setShowPlayer(true)}
            aria-label={`${embed.alt}のYouTubeプレイヤーを表示`}
            className="group relative flex h-full w-full items-center justify-center focus:outline-none focus-visible:ring-4 focus-visible:ring-inset focus-visible:ring-apricot"
          >
            <span className="absolute inset-x-2 bottom-2 mx-auto w-fit max-w-[calc(100%-1rem)] rounded-full bg-paper/95 px-4 py-2 text-xs font-bold leading-5 text-sage-deep shadow-card group-hover:bg-paper sm:text-sm">
              ▶ 動画を表示
            </span>
          </button>
        )}
      </div>
      <p className="px-3 py-3 text-sm">
        <ExternalLink href={embed.sourceUrl} className="font-medium text-sage hover:underline">
          YouTubeで見る
        </ExternalLink>
      </p>
    </div>
  );
}
