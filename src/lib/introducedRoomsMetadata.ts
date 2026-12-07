import {
  INTRODUCED_ROOMS_PAGE_TITLE,
} from "../data/introducedRooms.ts";
import { canonicalUrl, introducedRoomsUrl, site } from "../data/site.ts";

export const introducedRoomsPageMetadata = {
  title: `${INTRODUCED_ROOMS_PAGE_TITLE} | みりぃ ファンサイト（非公式）`,
  description:
    "2026年12月7日、ミスサークル2026終了後にみりぃ（三橋莉子 / Mily）さんがファンルームで紹介した配信仲間のSHOWROOMルームを、本人のグループ分けのまままとめたファン制作・非公式ページです。",
  canonical: introducedRoomsUrl(),
} as const;

export function introducedRoomsPageStructuredData(): object {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: INTRODUCED_ROOMS_PAGE_TITLE,
    description: introducedRoomsPageMetadata.description,
    url: introducedRoomsPageMetadata.canonical,
    inLanguage: site.language,
    isPartOf: {
      "@type": "WebSite",
      name: `${site.displayTitle}（非公式）`,
      url: canonicalUrl(),
    },
  };
}
