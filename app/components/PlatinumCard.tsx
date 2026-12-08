"use client";

import { useId, useRef } from "react";
import { profile } from "../data/profile";

// The FPT mark (public/assets/logos/fpt.svg, viewBox 34x21), drawn in the card's platinum: the three tiles
// in silver with the letters F, P, T cut out of them, like the rest of the card's print.
const FPT_TILES = [
  "M6.68439 3.50089C4.75756 3.50089 3.12259 4.75793 2.55021 6.5013C2.53888 6.54111 2.52471 6.58093 2.51338 6.6179L2.41703 6.99331L0 17.499H6.08934C7.90849 17.499 9.45845 16.3415 10.0478 14.7204L10.2774 13.7193L12.6292 3.49805H6.68439V3.50089Z",
  "M18.1691 0C16.18 0 14.5025 1.34236 13.984 3.17389C13.9443 3.3104 13.9131 3.44976 13.8876 3.59196L9.88379 21H15.8286C17.866 21 19.5746 19.5951 20.0506 17.6981H20.0535L24.1196 0H18.1691Z",
  "M28.0555 3.50098C26.1967 3.50098 24.6099 4.6727 23.9865 6.31937C23.9553 6.40469 23.8448 6.75165 23.8448 6.75165L21.3711 17.5019H27.3159C29.3589 17.5019 31.0732 16.0885 31.5408 14.183C31.5408 14.183 31.5408 14.183 31.5408 14.1858L33.9975 3.50382H28.0555V3.50098Z",
];
const FPT_LETTERS = [
  "M4.03217 7.37699C3.69781 7.6557 3.48246 7.99413 3.41728 8.26431L2.15918 13.9637H2.23002C2.62105 13.9637 2.98942 13.8243 3.32378 13.5484C3.66097 13.2726 3.87349 12.9341 3.95566 12.5445L4.27869 11.0969H6.97908C7.37011 11.0969 7.74131 10.9576 8.07851 10.6817C8.4157 10.4058 8.63105 10.0646 8.71606 9.67208L8.73023 9.60098H4.61305L4.86524 8.46055H8.76706C9.1581 8.46055 9.52646 8.32119 9.86366 8.04817C10.198 7.7723 10.4049 7.42818 10.4955 7.03855L10.5125 6.96745H5.12593C4.73489 6.96176 4.36653 7.10112 4.03217 7.37699Z",
  "M31.52 7.30069C31.3047 7.08455 31.0213 6.97363 30.6813 6.97363H25.2975L25.289 7.02198C25.2691 7.12721 25.2578 7.22675 25.2578 7.3206C25.2578 7.6505 25.3683 7.92637 25.5837 8.14535C25.8019 8.3615 26.0824 8.47241 26.4252 8.47241H27.587L26.4196 13.9642H26.4932C26.8843 13.9642 27.2498 13.8248 27.5842 13.5518C27.9185 13.2759 28.1254 12.9375 28.2076 12.545L29.0718 8.46957H31.809L31.8175 8.42122C31.8374 8.32168 31.8487 8.21645 31.8487 8.11407C31.8459 7.78986 31.7354 7.51683 31.52 7.30069Z",
  "M19.7101 6.96223H16.0718L16.0747 6.95654H14.5785L13.0938 13.9641H13.1646C13.5556 13.9641 13.924 13.8248 14.2555 13.5489C14.587 13.273 14.7967 12.9346 14.8789 12.545L15.1821 11.1059H18.8544C19.2454 11.1059 19.611 10.9666 19.9453 10.6935C20.2768 10.4205 20.4894 10.0792 20.5772 9.68108L20.8521 8.41551C20.8719 8.31597 20.8832 8.21359 20.8832 8.10836C20.8832 7.78414 20.7727 7.51112 20.5517 7.29213C20.3364 7.07315 20.0502 6.96223 19.7101 6.96223ZM15.7488 8.46101H19.3531L19.1038 9.60714H15.4995L15.7488 8.46101Z",
];

// Flat grey facets, as printed on premium card stock (viewBox 1586x1000).
const FACETS: [string, string, number][] = [
  ["40,390 250,390 145,540", "#8e8e93", 0.55],
  ["250,390 145,540 355,540", "#5d5d62", 0.6],
  ["145,540 355,540 250,690", "#76767b", 0.5],
  ["40,540 145,540 92,620", "#9d9da2", 0.4],
  ["355,450 470,450 412,535", "#6c6c71", 0.45],
  ["260,300 340,300 300,360", "#a3a3a8", 0.4],
  ["1020,110 1250,110 1135,250", "#8a8a8f", 0.5],
  ["1135,250 1020,390 1250,390", "#66666b", 0.55],
  ["1250,110 1340,110 1295,175", "#a0a0a5", 0.38],
  ["1250,390 1340,390 1295,325", "#77777c", 0.38],
];

type Props = {
  /** Micro-label beside the date, two lines (like VALID THRU). */
  dateLabel?: [string, string];
  dateValue: string;
  /** Small label under the DEV mark (like "Debit" under VISA). */
  networkLabel?: string;
};

/**
 * The signature contact card, modelled on premium bank cards: charcoal matte stock, flat grey facets,
 * flat silver print, thin round numerals, a formal script and a heavy-italic mark. Every size is in
 * cqw (1% of the card's width) so it scales as one piece. Tilts and catches the light under a mouse.
 */
export default function PlatinumCard({ dateLabel = ["SHIPPING", "SINCE"], dateValue, networkLabel = "Software" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  // Unique per card (the portfolio and /card can both render one); only characters valid in url(#…).
  const maskId = `fpt-${useId().replace(/[^\w-]/g, "")}`;

  function onMove(e: React.PointerEvent<HTMLDivElement>) {
    const card = ref.current;
    if (!card || e.pointerType !== "mouse" || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = card.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    card.style.setProperty("--ry", `${(x - 0.5) * 12}deg`);
    card.style.setProperty("--rx", `${(0.5 - y) * 9}deg`);
    card.style.setProperty("--gx", `${x * 100}%`);
    card.style.setProperty("--gy", `${y * 100}%`);
    card.style.setProperty("--glare", "1");
  }

  function onLeave() {
    ["--rx", "--ry", "--glare"].forEach((name) => ref.current?.style.removeProperty(name));
  }

  return (
    <div className="@container [perspective:1100px]">
      <div
        ref={ref}
        onPointerMove={onMove}
        onPointerLeave={onLeave}
        role="img"
        aria-label={`Contact card: ${profile.nickname}, ${profile.nameAscii}, phone ${profile.phoneCard}, ${profile.title}`}
        className="relative aspect-[1.586] w-full overflow-hidden rounded-[4.4cqw] font-display text-[#e6e6e9] shadow-[inset_0_1px_0_rgb(255_255_255/.12),inset_0_0_0_1px_rgb(255_255_255/.05),0_50px_80px_-30px_rgb(0_0_0/.95),0_20px_34px_-18px_rgb(0_0_0/.7)] transition-transform duration-500 ease-[cubic-bezier(.2,.7,.2,1)] [transform:rotateX(var(--rx,0deg))_rotateY(var(--ry,0deg))] motion-reduce:transition-none"
        style={{
          background:
            "linear-gradient(118deg, rgb(255 255 255 / 0) 30%, rgb(255 255 255 / .06) 48%, rgb(255 255 255 / 0) 66%), radial-gradient(130% 100% at 100% 0%, #4a4a4e 0%, rgb(74 74 78 / 0) 55%), linear-gradient(155deg, #3b3b3f 0%, #2a2a2d 45%, #1e1e21 100%)",
        }}
      >
        {/* Matte grain */}
        <div aria-hidden className="card-grain pointer-events-none absolute inset-0 opacity-[.28] mix-blend-overlay" />
        {/* Light sweep on load */}
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-x-[60%] -inset-y-[30%] animate-sweep bg-[linear-gradient(112deg,rgb(255_255_255/0)_42%,rgb(255_255_255/.12)_50%,rgb(255_255_255/0)_58%)] motion-reduce:hidden"
        />
        {/* Glare under the pointer */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-[var(--glare,0)] transition-opacity duration-300 [background:radial-gradient(60%_80%_at_var(--gx,50%)_var(--gy,0%),rgb(255_255_255/.10),rgb(255_255_255/0)_60%)]"
        />

        <svg aria-hidden className="absolute inset-0 size-full" viewBox="0 0 1586 1000" preserveAspectRatio="none">
          {FACETS.map(([points, fill, opacity]) => (
            <polygon key={points} points={points} fill={fill} opacity={opacity} />
          ))}
        </svg>

        <div aria-hidden>
          {/* Issuer slot: the FPT Software logo, its tri-colour mark then the wordmark */}
          <p className="absolute top-[9%] left-[31%] flex items-center gap-[1.2cqw] text-[5.8cqw] leading-none font-bold tracking-[-.01em]">
            <svg viewBox="0 0 34 21" className="h-[5.6cqw] w-[9.07cqw] fill-current">
              <defs>
                <mask id={maskId}>
                  <rect width="34" height="21" fill="white" />
                  {FPT_LETTERS.map((d) => (
                    <path key={d} d={d} fill="black" />
                  ))}
                </mask>
              </defs>
              <g mask={`url(#${maskId})`}>
                {FPT_TILES.map((d) => (
                  <path key={d} d={d} />
                ))}
              </g>
            </svg>
            Software
          </p>

          {/* Contactless mark */}
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className="absolute top-[21%] left-[55%] size-[5.8cqw]">
            <path d="M5.5 10.2a2.6 2.6 0 0 1 0 3.6M9 7.8a6 6 0 0 1 0 8.4M12.5 5.4a9.4 9.4 0 0 1 0 13.2M16 3a12.8 12.8 0 0 1 0 18" />
          </svg>

          <p className="absolute top-[39%] left-[15%] font-display text-[10.5cqw] leading-none font-medium tracking-[-0.02em] whitespace-nowrap text-[#dcdce0] [text-shadow:0_.2cqw_.3cqw_rgb(0_0_0/.35)]">
            {profile.nickname}
          </p>

          {/* EMV chip */}
          <svg viewBox="0 0 46 35" className="absolute top-[63.5%] left-[8%] h-[8.4cqw] w-[11cqw]">
            <defs>
              <linearGradient id="pcard-emv" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#ececef" />
                <stop offset=".5" stopColor="#b3b3b9" />
                <stop offset="1" stopColor="#d8d8dc" />
              </linearGradient>
            </defs>
            <rect x=".5" y=".5" width="45" height="34" rx="6" fill="url(#pcard-emv)" stroke="#808087" strokeWidth=".8" />
            <path d="M.5 12h13M.5 23h13M32.5 12h13M32.5 23h13M13.5 .5v34M32.5 .5v34M13.5 17.5h19" stroke="#808087" strokeWidth=".9" fill="none" />
          </svg>

          <p className="absolute top-[63.2%] left-[24.5%] text-[6.3cqw] leading-[1.15] font-light tracking-[.07em] whitespace-nowrap">{profile.phoneCard}</p>

          <p className="absolute top-[76.5%] left-[38%] flex items-center gap-[1.2cqw] leading-[1.15] whitespace-nowrap">
            <span className="text-right text-[1.35cqw] font-medium tracking-[.06em] text-[#b9b9be]">
              {dateLabel[0]}
              <br />
              {dateLabel[1]}
            </span>
            <span className="text-[3.1cqw] font-light tracking-[.08em]">{dateValue}</span>
          </p>

          <p className="absolute bottom-[5.5%] left-[8%] text-[3.7cqw] leading-[1.15] tracking-[.17em] whitespace-nowrap uppercase">{profile.nameAscii}</p>

          {/* Network slot (where VISA sits) */}
          <p className="absolute top-[43%] right-[6.5%] text-right leading-[.9]">
            <b className="block text-[9cqw] font-extrabold tracking-[-.02em] text-[#f2f2f4] italic">DEV</b>
            <small className="mt-[.6cqw] block text-[2.3cqw] font-normal text-[#c4c4c9]">{networkLabel}</small>
          </p>
        </div>
      </div>
    </div>
  );
}
