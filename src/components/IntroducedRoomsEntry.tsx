import {
  INTRODUCED_ROOMS_PAGE_TITLE,
  INTRODUCED_ROOMS_ROUTE,
  introducedRoomCategories,
  introducedRoomCount,
} from "../data/introducedRooms";

export function IntroducedRoomsEntry() {
  return (
    <a
      href={INTRODUCED_ROOMS_ROUTE}
      className="mt-4 flex min-w-0 items-center gap-4 rounded-3xl border-2 border-sage/40 bg-sage-soft p-5 shadow-card transition-colors hover:bg-sage-soft/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage sm:p-6"
    >
      <span
        aria-hidden="true"
        className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-sage text-2xl text-white"
      >
        ⌂
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-xl font-bold text-ink sm:text-2xl">
          {INTRODUCED_ROOMS_PAGE_TITLE}
        </span>
        <span className="mt-1 block text-sm leading-6 text-ink-muted">
          2026年12月7日に紹介された{introducedRoomCategories.length}枠・
          {introducedRoomCount()}ルーム
        </span>
        <span className="mt-3 inline-flex min-h-11 items-center rounded-full bg-sage px-5 py-2 text-sm font-bold text-white">
          ルーム集を見る →
        </span>
      </span>
    </a>
  );
}
