import { tiktokCampusMakeupVideo } from "../../src/data/tiktokCampusMakeupVideo.ts";
import { tiktokOct04SelfieVideo } from "../../src/data/tiktokOct04SelfieVideo.ts";
import { tiktokOct07RibbonVideo } from "../../src/data/tiktokOct07RibbonVideo.ts";
import { tiktokSeasideCircleSharedVideo } from "../../src/data/tiktokSeasideCircleSharedVideo.ts";
// This confirmed-on October 3 item did not exist in the historical September snapshot.
tiktokCampusMakeupVideo.published = false;
// October 4 TikTok post did not exist in the September 22 historical snapshot.
tiktokOct04SelfieVideo.published = false;
tiktokOct07RibbonVideo.published = false;
// This owner-shared TikTok was not yet available in the historical September snapshot.
tiktokSeasideCircleSharedVideo.published = false;
/**
 * Historical tests were written against the site as it stood on 2026-09-22.
 * Node runs test files in separate workers, so remove later records from
 * the in-memory arrays for those historical assertions.
 * Current tests import the unmodified production data directly.
 */
import { news } from "../../src/data/news.ts";
import { galleryVideos } from "../../src/data/galleryVideos.ts";
import { media } from "../../src/data/media.ts";

const newNewsIds = new Set([
  "2026-12-08-instagram-odango-bag",
  "2026-12-07-instagram-american-dog",
  "2026-12-07-youtube-mily-diary",
  "2026-12-07-x-night-stream-2200",
  "2026-12-05-instagram-documentary-reel",
  "2026-11-29-radio-seasidecircle-studio-story",
  "2026-11-26-instagram-yamaokaya-umihotaru",
  "2026-11-25-instagram-finalist-announce",
  "2026-11-24-instagram-komorebi-photos",
  "2026-11-23-instagram-malatang-vlog",
  "2026-11-23-campus-girls-ex4-paton-vote",
  "2026-11-14-radio-seasidecircle-weekly",
  "2026-11-14-instagram-story-ohayo",
  "2026-11-13-instagram-autumn-leaves",
  "2026-11-07-x-showroom-sr-final-schedule",
  "2026-11-02-x-entry-photo-change",
  "2026-10-31-fanroom-stream-update",
  "2026-10-31-stream-thanks-instagram-story",
  "2026-10-29-x-miss-circle-semifinal-period",
  "2026-10-25-radio-halloween-stories",
  "2026-10-23-x-cold-morning-malatang",
  "2026-10-17-x-relaxed-morning-showroom",
  "2026-10-16-x-red-riding-hood-new-video",
  "2026-10-16-tiktok-seasidecircle-shared",
  "2026-10-15-miss-circle-semifinal-advance",
  "2026-10-15-x-sleep-check-in",
  "2026-10-13-x-first-cosplay-red-riding-hood",
  "2026-10-12-fourth-round-final-day-story",
  "2026-10-11-x-fourth-round-final-day-peace",
  "2026-10-07-tiktok-ribbon",
  "2026-10-04-tiktok-selfie",
  "2026-10-11-radio-tournament-stories",
  "2026-10-08-fanroom-voice-message",
  "2026-10-08-showroom-announced-schedule",
  "2026-10-05-car-vote-day-four-x",
  "2026-10-04-confirmed-vote-support-video",
  "2026-10-04-radio-anniversary-stories",
  "2026-10-03-confirmed-tiktok-campus-makeup",
  "2026-10-01-mixch-kossori",
  "2026-09-24-tiktok-good-vibes",
  "2026-09-27-radio-kawaii-story",
  "2026-09-26-fanroom-night-thanks-board",
  "2026-09-26-fanroom-recording-finished",
  "2026-09-26-fanroom-morning-dream-gongcha",
  "2026-09-25-fanroom-thanks-and-finals",
  "2026-09-25-super-oreo-mcflurry-x",
  "2026-09-25-first-avatar-distribution-x",
  "2026-09-24-face-to-face-class-story",
  "2026-09-23-fanroom-selfie-voices",
  "2026-09-23-morning-commute-x",
  "2026-09-23-morning-commute-story",
  "2026-09-23-paton-thanks-story",
]);
const newVideoIds = new Set([
  "mily-b237-01-red-hood-radio-story",
  "mily-b237-02-halloween-radio-story",
  "mily-b237-03-halloween-radio-poster-story",
  "mily-b237-04-radio-duo-story",
  "mily-b217-01-fourth-round-final-day-story",
  "mily-b216-01-x-final-day-peace",
  "mily-b201-01-radio-tournament-story",
  "mily-b201-02-radio-message-story",
  "mily-b187-01-vote-support",
  "mily-b186-01-radio-anniversary-story",
  "mily-b186-02-radio-message-story",
  "mixch-m-1pcWWQwK",
  "mily-b168-03-radio-studio-story",
  "mily-b168-04-radio-message-stars-story",
  "mily-b168-01-kawaii-radio-story",
  "mily-b146-01-face-to-face-class-story",
  "mily-b144-02-morning-x",
  "mily-b144-01-morning-commute-story",
]);

// Exclude the additional October 16 program TikTok from historical fixtures.
import { tiktokSeasideCirclePoseVideo } from "../../src/data/tiktokSeasideCirclePoseVideo.ts";
tiktokSeasideCirclePoseVideo.published = false;
newNewsIds.add("2026-10-16-tiktok-seasidecircle-hand-poses");

for (let index = news.length - 1; index >= 0; index--) {
  if (newNewsIds.has(news[index].id)) news.splice(index, 1);
}
for (let index = galleryVideos.length - 1; index >= 0; index--) {
  if (newVideoIds.has(galleryVideos[index].id)) galleryVideos.splice(index, 1);
}
for (let index = media.length - 1; index >= 0; index--) {
  if (["mily-b145-03", "mily-b168-02"].includes(media[index].id) || media[index].id.startsWith("mily-b219-") || media[index].id.startsWith("mily-b277-") || media[index].id.startsWith("mily-b278-") || media[index].id.startsWith("mily-b280-") || media[index].id.startsWith("mily-b282-") || media[index].id.startsWith("mily-b283-") || media[index].id.startsWith("mily-b281-") || media[index].id.startsWith("mily-b284-") || media[index].id.startsWith("mily-b285-")) media.splice(index, 1);
}
