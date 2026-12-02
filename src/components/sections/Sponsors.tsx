import { useEffect, useMemo, useState, type CSSProperties } from "react";

import akamaiLogo from "../../assets/logos/akamai_pad.svg";
import googleLogo from "../../assets/logos/google_pad.svg";
import microsoftLogo from "../../assets/logos/microsoft_pad.svg";
import ukgLogo from "../../assets/logos/UKG_pad.svg";
import fordLogo from "../../assets/logos/ford_pad.svg";
import assLogo from "../../assets/logos/ass_pad.svg";
import bnyLogo from "../../assets/logos/BNY_pad.svg";
import chevronLogo from "../../assets/logos/chevron_pad.svg";
import datadogLogo from "../../assets/logos/datadog_pad.svg";
import pfizerLogo from "../../assets/logos/pfizer_pad.svg";
import truistLogo from "../../assets/logos/truist_pad.svg";
import cattailSticker from "../../assets/stickers/cattail.webp";
import shrubsSticker from "../../assets/stickers/shrub.webp";

import lilyPad1 from "../../assets/stickers/Highest_Priority_LilyPad.png";
import lilyPad2 from "../../assets/stickers/Second_Priority_LilyPad.png";
import lilyPad3 from "../../assets/stickers/Third_Priority_LilyPad.png";

import BG from "../../assets/Middle_backgrounds.jpeg";
import mobileBaseBg from "../../assets/background_mobile.webp";
import sponsorsTopMobileBg from "../../assets/sponsors_bg_mobile.webp";
import sponsorsTopDesktopBg from "../../assets/Desktop_sponsors.png";

interface Sponsor {
  name: string;
  logo: string;
  careersUrl: string;
  priority: 1 | 2 | 3;
  /** Optional custom size/offset classes to fine-tune specific logos */
  logoClass?: string;
  /** Set true when the logo asset already includes its own lily pad */
  combinedPad?: boolean;
}

const FULL_PAD_CLASS = "h-full w-full select-none object-contain";

const sponsors: Sponsor[] = [
  {
    name: "Akamai",
    logo: akamaiLogo,
    careersUrl: "https://www.akamai.com/careers",
    priority: 1,
    combinedPad: true,
    logoClass: FULL_PAD_CLASS,
  },
  {
    name: "Assurant",
    logo: assLogo,
    careersUrl: "https://www.assurant.com/careers",
    priority: 1,
    combinedPad: true,
    logoClass: "h-[82%] w-[82%] select-none object-contain",
  },
  {
    name: "BNY",
    logo: bnyLogo,
    careersUrl: "https://www.bny.com/corporate/global/en/careers.html",
    priority: 2,
    combinedPad: true,
    logoClass: FULL_PAD_CLASS,
  },
  {
    name: "Chevron",
    logo: chevronLogo,
    careersUrl: "https://careers.chevron.com/",
    priority: 1,
    combinedPad: true,
    logoClass: "h-[82%] w-[82%] select-none object-contain",
  },
  {
    name: "Datadog",
    logo: datadogLogo,
    careersUrl: "https://careers.datadoghq.com/",
    priority: 2,
    combinedPad: true,
    logoClass: "h-[80%] w-[80%] select-none object-contain",
  },
  {
    name: "Ford",
    logo: fordLogo,
    careersUrl: "https://careers.ford.com/",
    priority: 1,
    combinedPad: true,
    logoClass: FULL_PAD_CLASS,
  },
  {
    name: "Google",
    logo: googleLogo,
    careersUrl: "https://www.google.com/about/careers/applications/",
    priority: 3,
    combinedPad: true,
    logoClass: FULL_PAD_CLASS,
  },
  {
    name: "Microsoft",
    logo: microsoftLogo,
    careersUrl: "https://careers.microsoft.com/",
    priority: 3,
    combinedPad: true,
    logoClass: FULL_PAD_CLASS,
  },
  {
    name: "Pfizer",
    logo: pfizerLogo,
    careersUrl: "https://www.pfizer.com/about/careers",
    priority: 2,
    combinedPad: true,
    logoClass: FULL_PAD_CLASS,
  },
  {
    name: "Truist",
    logo: truistLogo,
    careersUrl: "https://www.truist.com/careers",
    priority: 3,
    combinedPad: true,
    logoClass: FULL_PAD_CLASS,
  },
  {
    name: "UKG",
    logo: ukgLogo,
    careersUrl: "https://www.ukg.com/about-us/careers",
    priority: 2,
    combinedPad: true,
    logoClass: FULL_PAD_CLASS,
  },
];

const lilyPads = { 1: lilyPad1, 2: lilyPad2, 3: lilyPad3 };

// Mobile & tablet-mini sizes (1 largest -> 2 medium -> 3 smallest); md: desktop sizes untouched
const padSizeByPriority: Record<1 | 2 | 3, string> = {
  1: "h-28 w-28 sm:h-32 sm:w-32 md:h-48 md:w-48",
  2: "h-24 w-24 sm:h-28 sm:w-38 md:h-44 md:w-44",
  3: "h-20 w-20 sm:h-22 sm:w-22 md:h-40 md:w-40",
};

const logoSizeByPriority: Record<1 | 2 | 3, string> = {
  1: "max-h-16 max-w-28 sm:max-h-18 sm:max-w-30 md:max-h-20 md:max-w-32",
  2: "max-h-14 max-w-24 sm:max-h-16 sm:max-w-26 md:max-h-18 md:max-w-28",
  3: "max-h-12 max-w-20 sm:max-h-14 sm:max-w-22 md:max-h-16 md:max-w-24",
};

// Staggered left / center / right pond placements on mobile (reset at md: so desktop stays untouched)
const mobilePondSlots = [
  { className: "left-[71%] top-[16%] rotate-2 md:static md:translate-x-0 md:translate-y-5 md:rotate-0" },
  { className: "left-[30%] top-[18%] -rotate-5 md:static md:translate-x-0 md:translate-y-0 md:rotate-0" },
  { className: "left-[48%] top-[30%] -rotate-2 md:static md:translate-x-0 md:translate-y-5 md:rotate-0" },
  { className: "left-[72%] top-[39%] rotate-3 md:static md:translate-x-0 md:translate-y-0 md:rotate-0" },
  { className: "left-[30%] top-[45%] rotate-1 md:static md:translate-x-0 md:translate-y-0 md:rotate-0" },
  { className: "left-[60%] top-[52%] rotate-2 md:static md:translate-x-0 md:translate-y-0 md:rotate-0" },
  { className: "left-[28%] top-[64%] -rotate-5 md:static md:translate-x-0 md:translate-y-5 md:rotate-0" },
  { className: "left-[72%] top-[66%] -rotate-2 md:static md:translate-x-0 md:translate-y-5 md:rotate-0" },
  { className: "left-[46%] top-[76%] rotate-1 md:static md:translate-x-0 md:translate-y-0 md:rotate-0" },
  { className: "left-[70%] top-[88%] rotate-2 md:static md:translate-x-0 md:translate-y-0 md:rotate-0" },
  { className: "left-[30%] top-[89%] -rotate-4 md:static md:translate-x-0 md:translate-y-5 md:rotate-0" },
];

/** Number of pads in each of the two middle rows on desktop */
const DESKTOP_MIDDLE_ROW_SIZE = 4;

/**
- Splits the pond into desktop rows: two middle rows of 4, with the
- leftover pads split between a top and bottom row (e.g. 11 → 2 / 4 / 4 / 1).
 */
function toDesktopRows<T>(items: T[]): T[][] {
  const middleTotal = Math.min(items.length, DESKTOP_MIDDLE_ROW_SIZE * 2);
  const remainder = items.length - middleTotal;
  const topCount = Math.ceil(remainder / 2);

  const top = items.slice(0, topCount);
  const middle = items.slice(topCount, topCount + middleTotal);
  const bottom = items.slice(topCount + middleTotal);

  const rows: T[][] = [];
  if (top.length) rows.push(top);
  for (let i = 0; i < middle.length; i += DESKTOP_MIDDLE_ROW_SIZE) {
    rows.push(middle.slice(i, i + DESKTOP_MIDDLE_ROW_SIZE));
  }
  if (bottom.length) rows.push(bottom);
  return rows;
}

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function useIsDesktop() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth >= 768 : true
  );

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 768px)");
    const handleChange = () => setIsDesktop(mediaQuery.matches);
    handleChange();
    mediaQuery.addEventListener("change", handleChange);
    return () => mediaQuery.removeEventListener("change", handleChange);
  }, []);

  return isDesktop;
}

function SponsorPad({
  sponsor,
  positionClass,
  bobDelaySeconds,
}: {
  sponsor: Sponsor;
  positionClass: string;
  bobDelaySeconds?: number;
}) {
  return (
    <li
      className={`relative flex items-center justify-center ${
        padSizeByPriority[sponsor.priority]
      } ${positionClass}`}
    >
      <a
        href={sponsor.careersUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${sponsor.name} careers (opens in a new tab)`}
        style={
          bobDelaySeconds !== undefined
            ? { animationDelay: `${bobDelaySeconds}s` }
            : undefined
        }
        className={`sponsor-pad-bob group relative flex h-full w-full items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hot-pink ${
          sponsor.combinedPad ? "" : "p-4"
        }`}
      >
        {!sponsor.combinedPad && (
          <img
            src={lilyPads[sponsor.priority]}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
          />
        )}
        <img
          src={sponsor.logo}
          alt={sponsor.name}
          className={`relative z-10 object-contain ${
            sponsor.logoClass ?? logoSizeByPriority[sponsor.priority]
          }`}
        />
      </a>
    </li>
  );
}

export default function Sponsors() {
  // Shuffled once when the page loads (not on every re-render)
  const pond = useMemo(() => shuffle(sponsors), []);
  const desktopRows = useMemo(() => toDesktopRows(pond), [pond]);
  const isDesktop = useIsDesktop();

  const sectionStyle: CSSProperties = isDesktop
    ? {
        backgroundImage: `url(${BG})`,
        backgroundSize: "100% auto",
      }
    : {
        backgroundImage: `url("${mobileBaseBg}")`,
        backgroundSize: "cover",
        backgroundPosition: "top center",
        backgroundRepeat: "no-repeat",
      };

  const pondBgStyle: CSSProperties | undefined = isDesktop
    ? {
        backgroundImage: `url(${sponsorsTopDesktopBg})`,
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      }
    : {
        backgroundImage: `url("${sponsorsTopMobileBg}")`,
        backgroundSize: "100% 100%",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
      };

  return (
    <section
      className="mx-auto flex w-full flex-col items-center py-16 md:aspect-1536/1065 md:py-24"
      style={sectionStyle}
    >
      <style>{`
        @media (prefers-reduced-motion: no-preference) {
          @keyframes sponsorPadBob {
            0%, 100% {
              transform: translateY(0px) rotate(0deg);
            }
            50% {
              transform: translateY(-6px) rotate(2deg);
            }
          }
          .sponsor-pad-bob {
            animation: sponsorPadBob 4s ease-in-out infinite;
            will-change: transform;
          }
        }
      `}</style>

      <h2 className="mb-8 text-center font-the-seasons text-4xl tracking-wide text-burgundy md:mb-12 md:text-5xl">
        Past Sponsors
      </h2>

      <div
        className="relative flex w-full justify-center overflow-x-clip pt-6 pb-10 md:static md:overflow-visible md:pt-0 md:pb-0"
        style={pondBgStyle}
      >
        {/* Mobile pond border botanicals */}
        <img
          src={cattailSticker}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute top-4 left-25 z-10 w-12 rotate-1 select-none md:hidden"
        />
        <img
          src={shrubsSticker}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-11 bottom-42 z-10 w-16 rotate-2 select-none md:hidden"
        />
        <img
          src={cattailSticker}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute right-10 bottom-40 z-10 w-12 rotate-2 select-none md:hidden"
        />

        {isDesktop ? (
          <div className="flex flex-col items-center gap-y-1 px-[2%] pt-28 pb-26">
            {desktopRows.map((row, rowIndex) => (
              <ul
                key={rowIndex}
                className="flex flex-nowrap items-center justify-center gap-x-10"
              >
                {row.map((sponsor, i) => (
                  <SponsorPad
                    key={sponsor.name}
                    sponsor={sponsor}
                    positionClass={i % 2 === 1 ? "translate-y-5" : "translate-y-0"}
                    bobDelaySeconds={-((i * 0.65) % 3.8)}
                  />
                ))}
              </ul>
            ))}
          </div>
        ) : (
          <ul className="max-md:relative max-md:h-[42rem] max-md:w-full max-md:max-w-[23rem] md:flex md:max-w-[52rem] md:flex-wrap md:items-center md:justify-center md:gap-x-10 md:gap-y-8 md:px-6">
            {pond.map((sponsor, i) => {
              const mobileSlot = mobilePondSlots[i % mobilePondSlots.length];
              const desktopStagger = i % 2 === 1 ? "md:translate-y-5" : "md:translate-y-0";

              return (
                <li
                  key={sponsor.name}
                  className={`max-md:absolute max-md:-translate-x-1/2 max-md:-translate-y-1/2 flex items-center justify-center ${
                    padSizeByPriority[sponsor.priority]
                  } ${mobileSlot.className} ${desktopStagger}`}
                >
                  <a
                    href={sponsor.careersUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${sponsor.name} careers (opens in a new tab)`}
                    style={
                      !isDesktop
                        ? {
                            animationDelay: `${-((i * 0.65) % 3.8)}s`,
                          }
                        : undefined
                    }
                    className={`sponsor-pad-bob group relative flex h-full w-full items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hot-pink ${
                      sponsor.combinedPad ? "" : "p-4"
                    }`}
                  >
                    {!sponsor.combinedPad && (
                      <img
                        src={lilyPads[sponsor.priority]}
                        alt=""
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                      />
                    )}
                    <img
                      src={sponsor.logo}
                      alt={sponsor.name}
                      className={`relative z-10 object-contain ${
                        sponsor.logoClass ?? logoSizeByPriority[sponsor.priority]
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </section>
  );
}