export * from "../../src/data/news.ts";
import { news as liveNews } from "../../src/data/news.ts";
// Preserve the historical NEWS snapshot before the October 3 morning recap.
const currentNews = liveNews.filter(({ id }) => id !== "2026-12-08-instagram-odango-bag" && id !== "2026-12-07-instagram-american-dog" && id !== "2026-12-07-youtube-mily-diary" && id !== "2026-12-07-x-night-stream-2200" && id !== "2026-12-05-instagram-documentary-reel" && id !== "2026-11-29-radio-seasidecircle-studio-story" && id !== "2026-11-26-instagram-yamaokaya-umihotaru" && id !== "2026-11-25-instagram-finalist-announce" && id !== "2026-11-24-instagram-komorebi-photos" && id !== "2026-11-23-instagram-malatang-vlog" && id !== "2026-11-23-campus-girls-ex4-paton-vote" && id !== "2026-11-19-showroom-morning-off-makeup" && id !== "2026-11-16-showroom-wing-takanawa-event" && id !== "2026-11-16-final-penlight-colors" && id !== "2026-11-11-miss-circle-final-advance" && id !== "2026-11-13-instagram-autumn-leaves" && id !== "2026-11-14-radio-seasidecircle-weekly" && id !== "2026-11-14-instagram-story-ohayo" && id !== "2026-11-07-x-showroom-sr-final-schedule" && id !== "2026-11-02-x-entry-photo-change" && id !== "2026-10-31-fanroom-stream-update" && id !== "2026-10-31-stream-thanks-instagram-story" && id !== "2026-10-29-x-miss-circle-semifinal-period" && id !== "2026-10-23-x-cold-morning-malatang" && id !== "2026-10-14-x-redhood-lip-gloss-video" && id !== "2026-10-13-x-first-cosplay-red-riding-hood" && id !== "2026-10-09-godiva-nana-instagram-archive" && id !== "2026-10-08-fanroom-voice-message" && id !== "2026-10-08-showroom-announced-schedule" && id !== "2026-10-07-fourth-round-official-update" && id !== "2026-10-06-night-showroom-recap" && id !== "2026-10-06-noon-showroom-recap" && id !== "2026-10-06-morning-showroom-recap" && id !== "2026-10-05-night-showroom-recap" && id !== "2026-10-05-morning-showroom-recap" && id !== "2026-10-05-paton-ex2-day2-guide" && id !== "2026-10-05-car-vote-day-four-x" && id !== "2026-10-04-night-showroom-recap" && id !== "2026-10-04-radio-anniversary-recap" && id !== "2026-10-04-day-showroom-recap" && id !== "2026-10-04-morning-showroom-recap" && id !== "2026-10-04-confirmed-vote-support-video" && id !== "2026-10-04-radio-anniversary-stories" && id !== "2026-10-03-morning-showroom-recap" && id !== "2026-10-03-confirmed-tiktok-campus-makeup");

/** Historical NEWS snapshot before the owner-dated b58 TikTok addition. */
export const news = currentNews.filter(
  ({ id }) => id !== "2026-10-12-fourth-round-final-day-story" &&
    id !== "2026-10-02-fourth-round-stream-schedule" &&
    id !== "2026-10-01-mixch-kossori" &&
    id !== "2026-09-29-record-cafe-mily-collection" &&
    id !== "2026-09-24-tiktok-good-vibes" &&
    id !== "2026-09-22-tiktok-ami-meet" &&
    id !== "2026-09-22-tiktok-ami-meet-story" &&
    id !== "2026-09-22-tiktok-ami-twin-coord" &&
    id !== "2026-09-21-agestock-yokohama" &&
    id !== "2026-09-21-tiktok-ami-tokyo" &&
    id !== "2026-09-20-cold-umbrella-story" &&
    id !== "2026-09-18-kikkake-and-regular-stream" &&
    id !== "2026-09-18-campus-girls-paton-15x-story" &&
    id !== "2026-09-16-miss-circle-fourth-round" &&
    id !== "2026-09-16-tiktok-kossori" &&
    id !== "2026-09-15-night-fanroom-thanks" &&
    id !== "2026-09-15-fanroom-incoming-call-voice" &&
    id !== "2026-09-12-avatar-achievement-story" &&
    id !== "2026-09-13-morning-fanroom-radio-vote" &&
    id !== "2026-09-13-seaside-circle-after-radio-thanks" &&
    id !== "2026-09-13-seaside-circle-solo-theme" &&
    id !== "2026-09-12-ohayo-panda-selfie" &&
    id !== "2026-09-11-miripochi-story" &&
    id !== "2026-09-11-night-stream-thanks-final-day-story" &&
    id !== "2026-09-11-night-fanroom-final-day" &&
    id !== "2026-09-11-morning-fanroom-voice" &&
    id !== "2026-09-09-morning-thanks-night-stream" &&
    id !== "2026-09-08-stream-thanks-morning-slot-story" &&
    id !== "2026-09-07-mixch-ex-period-day1" &&
    id !== "2026-09-07-campus-girls-finals-ex-vol1" &&
    id !== "2026-09-07-morning-thanks-vote-day5-story" &&
    id !== "2026-09-06-third-round-vote-day5-soon-story" &&
    id !== "2026-09-06-stream-thanks-next-slots" &&
    id !== "2026-09-06-campus-girls-prelim-final-result" &&
    id !== "2026-09-05-tiktok-radio-portrait" &&
    id !== "2026-09-05-morning-stream-thanks" &&
    id !== "2026-09-06-night-slot-2230" &&
    id !== "2026-09-04-third-round-vote-day2-story",
);
