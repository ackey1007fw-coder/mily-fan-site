import { ExternalLink } from "./components/ExternalLink";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import {
  INTRODUCED_ROOMS_CONTEXT_NOTE,
  INTRODUCED_ROOMS_ORDER_NOTE,
  INTRODUCED_ROOMS_PAGE_TITLE,
  introducedRoomCategories,
  introducedRoomCount,
  introducedRoomsClosing,
  introducedRoomsIntro,
} from "./data/introducedRooms";

const roomCount = introducedRoomCount();

export default function IntroducedRoomsPage() {
  return (
    <div className="min-h-screen bg-paper text-ink">
      <Header />
      <main>
        <header className="px-4 pb-8 pt-10 sm:pb-10 sm:pt-14">
          <div className="mx-auto max-w-3xl">
            <nav aria-label="パンくず" className="text-sm text-ink-muted">
              <a
                href="/activities/"
                className="font-semibold text-sage-deep underline underline-offset-4"
              >
                Activities
              </a>
              <span aria-hidden="true" className="px-2">
                /
              </span>
              <a
                href="/activities/live/"
                className="font-semibold text-sage-deep underline underline-offset-4"
              >
                ライブ配信
              </a>
              <span aria-hidden="true" className="px-2">
                /
              </span>
              <span>ルーム集</span>
            </nav>
            <p className="mt-8 text-xs font-semibold uppercase tracking-[0.2em] text-sage-deep">
              SHOWROOM Rooms
            </p>
            <h1 className="mt-2 text-4xl font-bold leading-tight tracking-tight text-ink sm:text-5xl">
              {INTRODUCED_ROOMS_PAGE_TITLE}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-ink sm:text-lg">
              {INTRODUCED_ROOMS_CONTEXT_NOTE}
            </p>
            <p className="mt-2 text-sm font-semibold text-ink-muted">
              {INTRODUCED_ROOMS_ORDER_NOTE}
            </p>
            <p className="mt-5 max-w-2xl text-sm leading-7 text-ink-muted">
              みりぃがファンルームに貼ったルーム名とリンクを、本人のグループ分けのまままとめたファン運営の非公式ページです。本人運営ではありません。各ルームの運営・内容はそれぞれの配信者に属します。
            </p>
            <div className="mt-6 space-y-4 rounded-3xl border border-sage/20 bg-paper-card p-5 shadow-card sm:p-7">
              {introducedRoomsIntro.map((line) => (
                <p key={line} className="break-words text-base leading-8 text-ink">
                  {line}
                </p>
              ))}
            </div>
            <nav
              aria-label="紹介された枠"
              className="mt-6 flex flex-wrap gap-2"
            >
              {introducedRoomCategories.map((category) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-bold text-sage-deep"
                >
                  {category.heading}
                </a>
              ))}
            </nav>
            <p className="mt-4 text-sm leading-7 text-ink-muted">
              {introducedRoomCategories.length}枠・{roomCount}ルーム。ルーム名そのものがリンクです。
            </p>
          </div>
        </header>

        <div className="px-4 pb-10">
          <div className="mx-auto max-w-3xl space-y-8">
            {introducedRoomCategories.map((category) => (
              <section
                key={category.id}
                id={category.id}
                aria-labelledby={`${category.id}-heading`}
                className="scroll-mt-24 rounded-3xl border border-sage/20 bg-paper-card p-5 shadow-card sm:p-7"
              >
                <h2
                  id={`${category.id}-heading`}
                  className="text-2xl font-bold text-ink"
                >
                  {category.heading}
                </h2>
                <ul className="mt-4 space-y-2">
                  {category.rooms.map((room) => (
                    <li key={room.id}>
                      <ExternalLink
                        href={room.url}
                        className="block min-h-11 break-words py-2 text-base font-semibold leading-7 text-sage-deep underline underline-offset-4 hover:text-sage"
                      >
                        {room.name}
                      </ExternalLink>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </div>

        <section aria-labelledby="introduced-rooms-closing" className="px-4 pb-14">
          <div className="mx-auto max-w-3xl rounded-3xl border border-sage/20 bg-sage-soft/45 p-5 shadow-card sm:p-7">
            <h2 id="introduced-rooms-closing" className="sr-only">
              みりぃの結びの言葉
            </h2>
            <div className="space-y-4">
              {introducedRoomsClosing.map((line) => (
                <p key={line} className="break-words text-base leading-8 text-ink">
                  {line}
                </p>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
