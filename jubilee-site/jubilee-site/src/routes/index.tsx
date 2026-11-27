import { createFileRoute } from "@tanstack/react-router";
import { CalendarClock, MapPin, Music, Pause, Phone } from "lucide-react";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";

import cornerArt from "@/assets/floral-corner.jpg";
import goldBadge from "@/assets/gold-60.png";
import dividerArt from "@/assets/floral-divider.jpg";
import songUrl from "@/assets/jubilee-song.mp3";
import wheelUrl from "@/assets/ornament-wheel.jpg";
import { Countdown } from "@/components/invitation/Countdown";
import { MonthCalendar } from "@/components/invitation/MonthCalendar";
import { Reveal } from "@/components/invitation/Reveal";
import { RsvpForm } from "@/components/invitation/RsvpForm";
import { EVENT, monthName, weekdayName } from "@/lib/event";

const TITLE = "Мерейтой · 60 жас — Ғабиттің мерейтойына шақыру";
const DESCRIPTION =
  "Сіздерді 2027 жылғы 20 маусымда Астана қаласында өтетін 60 жас мерейтойына шақырамыз.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Invitation,
});

const MONTH_UPPER = monthName(EVENT.month).toLocaleUpperCase("kk");
const WEEKDAY_UPPER = weekdayName(EVENT.year, EVENT.month, EVENT.day).toLocaleUpperCase("kk");

const POEM = [
  "Келіңіздер, ағайын, шаттыққа бөленейік,",
  "Көңіл гүлі жайнап, нұрға кенелейік!",
  "Думанды тойымызға шақырамыз баршаңызды,",
  "Ақ тілектер ақтарылып, қуанышты бөлісейік!",
];

/** Plays the song on the first touch, click, key press or scroll, and lets guests toggle it. */
function useMusic() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);

  const play = useCallback(() => {
    // Browsers may refuse until the guest has interacted; the next interaction retries.
    audioRef.current?.play().catch(() => {});
  }, []);

  const toggle = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) play();
    else audio.pause();
  }, [play]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    audio.addEventListener("play", onPlay);
    audio.addEventListener("pause", onPause);

    const events = ["pointerdown", "touchstart", "keydown", "scroll"] as const;
    const stop = () => events.forEach((e) => window.removeEventListener(e, autoStart));
    function autoStart(event: Event) {
      const target = event.target;
      // The music buttons handle their own click.
      if (target instanceof Element && target.closest("[data-music-control]")) {
        stop();
        return;
      }
      audio?.play().then(stop).catch(() => {});
    }
    events.forEach((e) => window.addEventListener(e, autoStart, { passive: true }));

    return () => {
      stop();
      audio.removeEventListener("play", onPlay);
      audio.removeEventListener("pause", onPause);
    };
  }, []);

  return { audioRef, playing, toggle };
}

function SectionHeading({ children }: { children: ReactNode }) {
  return <h2 className="font-script text-[2.6rem] leading-tight text-primary">{children}</h2>;
}

function FloralDivider() {
  return (
    <img
      src={dividerArt}
      alt=""
      aria-hidden="true"
      loading="lazy"
      className="botanical mx-auto -my-6 w-72"
    />
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function Invitation() {
  const { audioRef, playing, toggle } = useMusic();
  const musicLabel = playing ? "ӘУЕНДІ ӨШІРУ" : "ӘУЕНДІ ҚОСУ";

  return (
    <div className="min-h-screen bg-surface">
      <audio ref={audioRef} src={songUrl} loop preload="none" />

      {/* Music toggle pinned to the top-right corner of the invitation */}
      <div className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="mx-auto flex max-w-[440px] justify-end p-4">
          <button
            type="button"
            data-music-control
            onClick={toggle}
            aria-label={musicLabel}
            aria-pressed={playing}
            className={`pointer-events-auto grid size-12 place-items-center rounded-full border border-gold bg-card/90 text-primary shadow-badge backdrop-blur ${playing ? "" : "music-pulse"}`}
          >
            {playing ? (
              <Pause aria-hidden="true" className="size-5" strokeWidth={1.5} />
            ) : (
              <Music aria-hidden="true" className="size-5" strokeWidth={1.5} />
            )}
          </button>
        </div>
      </div>

      <main className="paper relative mx-auto max-w-[440px] overflow-hidden shadow-page">
        {/* Hero */}
        <section className="hero-sky relative flex min-h-[46rem] flex-col items-center justify-center overflow-hidden px-10 pb-16 pt-24 text-center">
          <div className="relative grid size-72 place-items-center">
            <div
              aria-hidden="true"
              className="absolute left-1/2 top-1/2 size-[25rem] -translate-x-1/2 -translate-y-1/2"
            >
              <img src={wheelUrl} alt="" className="ornament-ghost spin-slow size-full" />
            </div>
            <h1 className="float-badge relative w-64">
              <img src={goldBadge} alt="60 жас" width={800} height={597} className="w-full" />
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-[80%] -translate-y-1/2 text-center text-2xl font-bold tracking-[0.3em] text-gold-ink"
              >
                ЖАС
              </span>
            </h1>
          </div>

          <p className="relative mt-14 font-script text-3xl text-primary">Мерейтой · 60 жас</p>
          <p className="relative mt-3 text-sm font-semibold tracking-[0.28em]">
            {MONTH_UPPER} {EVENT.year} ЖЫЛ
          </p>
          <button
            type="button"
            data-music-control
            onClick={toggle}
            className="btn-pill relative mt-7"
          >
            <Music aria-hidden="true" className="size-4" strokeWidth={1.75} />
            {musicLabel}
          </button>
        </section>

        {/* Poem and invitation */}
        <section className="relative px-7 pb-16 pt-12 text-center">
          <img
            src={wheelUrl}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="ornament-ghost spin-slow-reverse absolute -left-28 top-64 size-56 max-w-none"
          />
          <Reveal>
            <p className="font-script text-2xl leading-[1.6] text-primary">
              {POEM.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </p>
          </Reveal>
          <Reveal>
            <FloralDivider />
          </Reveal>
          <Reveal>
            <p className="text-lg font-semibold leading-relaxed tracking-[0.08em]">
              ҚАДІРЛІ АҒАЙЫН-ТУЫС, БАУЫРЛАР, ҚҰДА-ЖЕКЖАТ, НАҒАШЫ-ЖИЕН, БӨЛЕЛЕР, ҚҰРБЫ-ҚҰРДАС,
              ДОС-ЖАРАН ЖӘНЕ ӘРІПТЕСТЕР!
            </p>
            <p className="mt-7 text-xl leading-relaxed">
              Сіздерді аяулы әкеміз{" "}
              <span className="font-script text-3xl text-primary">{EVENT.honoreeGenitive}</span> 60
              жасқа толған мерейтойына арналған салтанатты дастарханымыздың құрметті қонағы
              болуға шақырамыз!
            </p>
          </Reveal>
        </section>

        {/* Date, calendar, countdown */}
        <section className="px-7 py-14 text-center">
          <Reveal>
            <SectionHeading>Той салтанаты:</SectionHeading>
            <div className="rule-gold mx-auto mt-7 w-full" />
            <div className="flex items-center justify-center gap-5 py-5">
              <span className="font-flourish text-[6.5rem] leading-none text-primary">
                {EVENT.day}
              </span>
              <p className="text-left text-xl font-semibold leading-snug tracking-[0.14em]">
                {MONTH_UPPER}
                <br />
                {WEEKDAY_UPPER}
                <br />
                {EVENT.year} ЖЫЛ
              </p>
            </div>
            <div className="rule-gold mx-auto w-full" />
            <p className="mt-6 text-xl font-bold tracking-[0.2em] text-primary">
              САҒАТ {EVENT.time}
            </p>
          </Reveal>
          <Reveal className="mt-12">
            <MonthCalendar />
          </Reveal>
          <Reveal className="mt-14">
            <CalendarClock
              aria-hidden="true"
              strokeWidth={1.25}
              className="mx-auto mb-4 size-14 text-gold"
            />
            <p className="mb-5 text-sm font-semibold tracking-[0.2em]">ТОЙҒА ДЕЙІН ҚАЛДЫ:</p>
            <Countdown />
          </Reveal>
        </section>

        <FloralDivider />

        {/* Location */}
        <section className="relative px-7 py-14 text-center">
          <img
            src={wheelUrl}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="ornament-ghost spin-slow -left-28 bottom-0 size-56 absolute max-w-none"
          />
          <Reveal>
            <SectionHeading>Той өтетін орын:</SectionHeading>
            <p className="mt-7 text-lg font-semibold leading-relaxed tracking-[0.12em]">
              {EVENT.city}
              {EVENT.street && (
                <>
                  ,
                  <br />
                  {EVENT.street}
                </>
              )}
            </p>
            <a
              href={EVENT.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill mt-8"
            >
              <MapPin aria-hidden="true" className="size-4" strokeWidth={1.75} />
              КАРТАНЫ АШУ
            </a>
          </Reveal>
        </section>

        <FloralDivider />

        {/* RSVP */}
        <section className="relative px-7 py-14 text-center">
          <img
            src={wheelUrl}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="ornament-ghost spin-slow-reverse -right-28 top-24 size-56 absolute max-w-none"
          />
          <Reveal>
            <SectionHeading>Сауалнама:</SectionHeading>
            <p className="mb-9 mt-5 text-sm font-semibold leading-relaxed tracking-[0.16em]">
              ТОЙҒА КЕЛЕТІНІҢІЗДІ РАСТАУЫҢЫЗДЫ ӨТІНЕМІЗ!
            </p>
            <RsvpForm />
          </Reveal>
        </section>

        <footer className="relative border-t border-border px-7 pb-10 pt-9 text-center">
          {/* No transformed wrapper here: it would isolate the multiply blend and show a pale disc. */}
          <img
            src={wheelUrl}
            alt=""
            aria-hidden="true"
            loading="lazy"
            className="ornament-ghost spin-slow absolute left-1/2 top-1/2 -ml-32 -mt-32 size-64 max-w-none"
          />
          <p className="relative text-xs font-semibold tracking-[0.2em] text-muted-foreground">
            ОСЫНДАЙ ШАҚЫРТУҒА ТАПСЫРЫС БЕРУ
          </p>
          <div className="relative mt-4 flex items-center justify-center gap-4">
            <a
              href="tel:+77751371817"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-gold px-5 text-sm font-semibold tracking-[0.08em] text-primary transition-colors hover:bg-accent"
            >
              <Phone aria-hidden="true" className="size-4" strokeWidth={1.75} />
              +7 775 137 1817
            </a>
            <a
              href="https://wa.me/77751371817"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="grid size-11 place-items-center rounded-full border border-gold text-primary transition-colors hover:bg-accent"
            >
              <WhatsAppIcon className="size-5" />
            </a>
          </div>
        </footer>
      </main>
    </div>
  );
}
