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

const padSizeByPriority: Record<1 | 2 | 3, string> = {
  1: "h-44 w-44 sm:h-48 sm:w-48 md:h-48 md:w-48",
  2: "h-40 w-40 sm:h-44 sm:w-44 md:h-44 md:w-44",
  3: "h-36 w-36 sm:h-40 sm:w-40 md:h-40 md:w-40",
};

const logoSizeByPriority: Record<1 | 2 | 3, string> = {
  1: "max-h-16 max-w-28 sm:max-h-18 sm:max-w-30 md:max-h-20 md:max-w-32",
  2: "max-h-14 max-w-24 sm:max-h-16 sm:max-w-26 md:max-h-18 md:max-w-28",
  3: "max-h-12 max-w-20 sm:max-h-14 sm:max-w-22 md:max-h-16 md:max-w-24",
};

// Mobile-only organic scatter offsets (reset at md: so desktop stays untouched)
const mobileScatterClasses = [
  "-translate-x-4 translate-y-1 md:translate-x-0 md:translate-y-0",
  "translate-x-5 translate-y-5 md:translate-x-0 md:translate-y-5",
  "translate-x-2 -translate-y-1 md:translate-x-0 md:translate-y-0",
  "-translate-x-5 translate-y-6 md:translate-x-0 md:translate-y-5",
  "translate-x-4 translate-y-2 md:translate-x-0 md:translate-y-0",
  "-translate-x-2 translate-y-7 md:translate-x-0 md:translate-y-5",
];

/** Number of pads in each of the two middle rows on desktop */
const DESKTOP_MIDDLE_ROW_SIZE = 4;

/**
 * Splits the pond into desktop rows: two middle rows of 4, with the
 * leftover pads split between a top and bottom row (e.g. 11 → 2 / 4 / 4 / 1).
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
}: {
  sponsor: Sponsor;
  positionClass: string;
}) {
  return (
    <li
      className={`relative flex items-center justify-center ${
        sponsor.combinedPad ? "" : "p-4"
      } ${padSizeByPriority[sponsor.priority]} ${positionClass}`}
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
      <h2 className="mb-8 text-center font-the-seasons text-4xl tracking-wide text-burgundy md:mb-12 md:text-5xl">
        Past Sponsors
      </h2>

      <div
        className="flex w-full justify-center pt-6 pb-10 md:pt-0 md:pb-0"
        style={pondBgStyle}
      >
<<<<<<< Updated upstream
        <ul className="flex max-w-[52rem] flex-wrap items-center justify-center gap-x-4 gap-y-5 px-4 sm:gap-6 sm:px-6 md:gap-x-10 md:gap-y-8">
          {pond.map((sponsor, i) => {
            const mobileScatter = mobileScatterClasses[i % mobileScatterClasses.length];
            const desktopStagger = i % 2 === 1 ? "md:translate-y-5" : "md:translate-y-0";

            return (
              <li
                key={sponsor.name}
                className={`relative flex items-center justify-center ${
                  padSizeByPriority[sponsor.priority]
                } ${mobileScatter} ${desktopStagger}`}
              >
                <a
                  href={sponsor.careersUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${sponsor.name} careers (opens in a new tab)`}
                  className={`group relative flex h-full w-full items-center justify-center rounded-full transition-transform duration-200 hover:scale-105 focus-visible:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-hot-pink ${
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
=======
        {isDesktop ? (
          // Desktop: explicit rows so the middle two always hold 4 pads.
          // The pond image stretches to fit this box, so the padding pushes
          // the rocky rim outward and keeps every pad on the water.
          <div className="flex flex-col items-center gap-y-2 px-[12%] pt-52 pb-60">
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
                  />
                ))}
              </ul>
            ))}
          </div>
        ) : (
          // Mobile: unchanged wrapping layout with organic scatter
          <ul className="flex max-w-[52rem] flex-wrap items-center justify-center gap-x-4 gap-y-5 px-4 sm:gap-6 sm:px-6 md:gap-x-10 md:gap-y-8">
            {pond.map((sponsor, i) => {
              const mobileScatter = mobileScatterClasses[i % mobileScatterClasses.length];
              const desktopStagger = i % 2 === 1 ? "md:translate-y-5" : "md:translate-y-0";

              return (
                <SponsorPad
                  key={sponsor.name}
                  sponsor={sponsor}
                  positionClass={`${mobileScatter} ${desktopStagger}`}
                />
              );
            })}
          </ul>
        )}
>>>>>>> Stashed changes
      </div>
    </section>
  );
}