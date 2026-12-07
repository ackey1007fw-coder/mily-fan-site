import { fourthRoundStreamSchedule, fourthRoundScheduleNewsImage, FOURTH_ROUND_SCHEDULE_X_URL, OCTOBER_8_SCHEDULE_X_URL, OCTOBER_12_FINAL_STREAM_SOURCE } from "../data/fourthRoundStreamSchedule";
import { X_FINAL_DAY_PEACE_POST_URL } from "../data/xFinalDayPeaceVideo";
import { missCircleFourthRoundWebVoteLink, missCircleFourthRoundShowroomEventLink, missCircleSemifinalWebVoteLink } from "../data/links";
import { finalStreamAnnouncement } from "../lib/finalStreamAnnouncement";
import { upcomingSlots } from "../data/streamSchedule";
import { formatSlotDate, useStreamSchedule } from "../lib/useStreamSchedule";
import { confirmedShowroomAction } from "../lib/homeToday";
import { useSupportEventClock } from "../lib/useSupportEventClock";
import { NewsImage } from "./NewsImage";
import { ExternalLink } from "./ExternalLink";
import { OCTOBER_31_FANROOM_URL } from "../data/oct31Plan";
import { upcomingOct31Slots } from "../lib/oct31Plan";
import { NOVEMBER_07_SCHEDULE_X_URL } from "../data/nov07Plan";
import { upcomingNov07Slots } from "../lib/nov07Plan";
import { DECEMBER_07_SCHEDULE_X_URL } from "../data/dec07Plan";
import { upcomingDec07Slots } from "../lib/dec07Plan";

export function AnnouncedStreamSchedule({ showSupportLink = true }: { showSupportLink?: boolean }) {
  const now = useSupportEventClock();
  const schedule = useStreamSchedule();
  const { roomUrl } = schedule;
  const showroomUrl = roomUrl ?? confirmedShowroomAction()?.url;
  const december07Slots = upcomingDec07Slots(now);
  if (december07Slots.length > 0) return (
    <section id="announced-stream" className="scroll-mt-24 px-4 py-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-sage/20 bg-paper-card p-5 shadow-card sm:p-6">
        <h2 className="text-xl font-bold text-ink">12月7日・本人告知の配信予定</h2>
        <p className="mt-2 text-sm leading-7 text-ink-muted">本人Xによると、同日の夜配信は22:00〜に変更です。終了時刻の案内はありません。</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {december07Slots.map(slot => <li key={slot.time} className="rounded-xl bg-sage-soft/50 px-4 py-3">
            <p className="font-semibold text-ink">{formatSlotDate(slot)} {slot.time}開始予定</p>
            {slot.note ? <p className="mt-1 text-sm text-ink-muted">{slot.note}</p> : null}
          </li>)}
        </ul>
        <p className="mt-3 text-xs leading-6 text-ink-muted">2026年・JST。12月7日7:35の本人Xに基づく予定で、実配信の記録ではありません。終了時刻は未確認です。SHOWROOMの登録予定とは別に表示しています。</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ExternalLink href={DECEMBER_07_SCHEDULE_X_URL} className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">本人Xの予定告知を見る</ExternalLink>
          {showroomUrl ? <ExternalLink href={showroomUrl} className="inline-flex min-h-11 items-center rounded-full bg-sage px-4 py-2 text-sm font-semibold text-white">みりぃのSHOWROOMへ</ExternalLink> : null}
          {showSupportLink ? <a href="/support/" className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">応援案内を見る</a> : null}
        </div>
      </div>
    </section>
  );
  const november07Slots = upcomingNov07Slots(now);
  if (november07Slots.length > 0) return (
    <section id="announced-stream" className="scroll-mt-24 px-4 py-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-sage/20 bg-paper-card p-5 shadow-card sm:p-6">
        <h2 className="text-xl font-bold text-ink">11月7日・本人告知の配信予定</h2>
        <p className="mt-2 text-sm leading-7 text-ink-muted">本人Xによると、SR審査の最終日は11月7日（土）です。7:00〜8:00と、21:00〜21:59の最終枠が案内されています。最終枠では、投票で選ばれた衣装を着ると案内しています。</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {november07Slots.map(slot => <li key={slot.time} className="rounded-xl bg-sage-soft/50 px-4 py-3">
            <p className="font-semibold text-ink">{formatSlotDate(slot)} {slot.time}〜{slot.endTime}</p>
            <p className="mt-1 text-sm text-ink-muted">{slot.note}</p>
          </li>)}
        </ul>
        <p className="mt-3 text-xs leading-6 text-ink-muted">2026年・JST。11月7日0:04の本人Xに基づく予定で、実配信の記録ではありません。終了予定時刻を過ぎた枠は一覧から外れます。WEB投票の期限（11月8日23:59 JST）とは別の案内です。SHOWROOMの登録予定とは別に表示しています。</p>
        <div className="mt-4 flex flex-wrap gap-3">
          <ExternalLink href={NOVEMBER_07_SCHEDULE_X_URL} className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">本人Xの予定告知を見る</ExternalLink>
          {showroomUrl ? <ExternalLink href={showroomUrl} className="inline-flex min-h-11 items-center rounded-full bg-sage px-4 py-2 text-sm font-semibold text-white">みりぃのSHOWROOMへ</ExternalLink> : null}
          <ExternalLink href={missCircleSemifinalWebVoteLink.url} className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">{missCircleSemifinalWebVoteLink.label}</ExternalLink>
          {showSupportLink ? <a href="/support/" className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">投票・応援案内を見る</a> : null}
        </div>
      </div>
    </section>
  );
  const october31Slots = upcomingOct31Slots(now);
  if (october31Slots.length > 0) return (
    <section id="announced-stream" className="scroll-mt-24 px-4 py-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-sage/20 bg-paper-card p-5 shadow-card sm:p-6">
        <h2 className="text-xl font-bold text-ink">10月31日・本人告知の配信予定</h2>
        <p className="mt-2 text-sm leading-7 text-ink-muted">夜のハロウィンコスプレ配信は21:05〜21:50。15:52の本人告知で開始時刻が変更されました。早朝のきっかけ枠は取りやめ、昼14:45〜15:15へ変更した日です。</p>
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {october31Slots.map(slot => <li key={slot.time} className="rounded-xl bg-sage-soft/50 px-4 py-3">
            <p className="font-semibold text-ink">{formatSlotDate(slot)} {slot.time}〜{slot.endTime}</p>
            <p className="mt-1 text-sm text-ink-muted">{slot.note}</p>
          </li>)}
        </ul>
        <p className="mt-3 text-xs leading-6 text-ink-muted">2026年・JST。10月31日05:32・08:08・15:52の本人告知に基づく予定で、実配信の記録ではありません。終了予定時刻を過ぎた枠は一覧から外れます。SHOWROOMの登録予定とは別の案内です。</p>
        <ExternalLink href={OCTOBER_31_FANROOM_URL} className="mt-4 inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">本人ファンルームで最新の案内を見る</ExternalLink>
      </div>
    </section>
  );
  const finalSlot = finalStreamAnnouncement(schedule, now);
  const slots = upcomingSlots(fourthRoundStreamSchedule.filter(slot => slot.date !== "2026-10-12"), [], now);
  if (finalSlot) slots.push(finalSlot);
  const hasFinalSlot = finalSlot !== null;
  const hasPosterSlots = slots.some(slot => slot.date < "2026-10-08");
  const hasOctober8Slots = slots.some(slot => slot.date === "2026-10-08");
  if (slots.length === 0) return null;
  return (
    <section id="announced-stream" className="scroll-mt-24 px-4 py-6">
      <div className="mx-auto max-w-3xl rounded-3xl border border-sage/20 bg-paper-card p-5 shadow-card sm:p-6">
        <h2 className="text-xl font-bold text-ink">{hasFinalSlot && slots.length === 1 ? "10月12日・四次審査の最終配信予定" : "四次審査・本人告知の配信予定"}</h2>
        <p className="mt-2 text-sm leading-7 text-ink-muted">本人X・配信内の告知に基づく予定（2026年・JST）で、実配信の記録ではありません。変更は本人の最新X・SHOWROOMをご確認ください。</p>
        {hasFinalSlot ? <>
          <p className="mt-2 text-sm leading-7 text-ink-muted">10月12日朝に21:00〜21:59を最終枠として案内。開始が少し早まる可能性があります。最新の登録予定がある場合は、下の開始時刻に優先して表示します。</p>
          <p className="mt-2 font-semibold leading-7 text-sage-deep">SHOWROOM審査は10/12 21:59まで。WEB投票は10/12 23:59までです（JST）。</p>
        </> : null}
        {hasOctober8Slots ? <p className="mt-2 text-sm leading-7 text-ink-muted">10月8日00:38の本人告知。10月8日は1.2倍DAYと案内されています。</p> : null}
        {hasPosterSlots ? <>
          <p className="mt-2 text-sm leading-7 text-ink-muted">10月3日〜7日は10月2日の本人告知画像に基づく予定です。</p>
          <NewsImage media={fourthRoundScheduleNewsImage} className="mt-4 h-auto w-full rounded-xl object-contain" />
          <p className="mt-2 text-xs text-ink-muted">画像をタップすると原寸で開きます。画像内の文字は下の予定一覧でも読めます。</p>
        </> : null}
        <ul className="mt-4 grid gap-2 sm:grid-cols-2">
          {slots.map(slot => <li key={`${slot.date}-${slot.time}`} className="rounded-xl bg-sage-soft/50 px-4 py-3">
            <span className="font-semibold text-ink">{formatSlotDate(slot)} {slot.endTime ? `${slot.time}〜${slot.endTime}` : `${slot.time}開始予定`}</span>
            {slot.note ? <p className="mt-1 text-sm text-ink-muted">{slot.note}</p> : null}
          </li>)}
        </ul>
        <p className="mt-3 text-xs leading-6 text-ink-muted">終了予定時刻を過ぎた枠は一覧から外れます。実際の配信開始はSHOWROOMでご確認ください。</p>
        <div className="mt-4 flex flex-wrap gap-3">
          {hasFinalSlot ? <>
            <a href={OCTOBER_12_FINAL_STREAM_SOURCE} className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">10月12日朝の本人案内を読む</a>
            <ExternalLink href={X_FINAL_DAY_PEACE_POST_URL} className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">本人Xの最終日告知を見る</ExternalLink>
            <ExternalLink href={missCircleFourthRoundWebVoteLink.url} className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">ENTRY 734にWEB投票する</ExternalLink>
            <ExternalLink href={missCircleFourthRoundShowroomEventLink.url} className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">SHOWROOM審査の公式案内</ExternalLink>
          </> : null}
          {hasOctober8Slots ? <ExternalLink href={OCTOBER_8_SCHEDULE_X_URL} className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">10月8日の本人X告知を見る</ExternalLink> : null}
          {hasPosterSlots ? <ExternalLink href={FOURTH_ROUND_SCHEDULE_X_URL} className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">10月2日の本人X告知を見る</ExternalLink> : null}
          {showroomUrl ? <ExternalLink href={showroomUrl} className="inline-flex min-h-11 items-center rounded-full bg-sage px-4 py-2 text-sm font-semibold text-white">みりぃのSHOWROOMへ</ExternalLink> : null}
          {showSupportLink ? <a href="/support/" className="inline-flex min-h-11 items-center rounded-full border border-sage/30 px-4 py-2 text-sm font-semibold text-sage-deep">投票・無料ギフト・イベント審査の案内</a> : null}
        </div>
      </div>
    </section>
  );
}
