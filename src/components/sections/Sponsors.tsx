import { useEffect, useMemo, useState, type CSSProperties } from "react";

import akamaiLogo from "../../assets/logos/akamai.png";
import googleLogo from "../../assets/logos/Google.png";
import microsoftLogo from "../../assets/logos/Microsoft.png";
import ukgLogo from "../../assets/logos/UKG.png";
import fordLogo from "../../assets/logos/Ford.png";
import assLogo from "../../assets/logos/Ass.png";
import bnyLogo from "../../assets/logos/BNY.svg";
import chevronLogo from "../../assets/logos/Chevron.png";
import datadogLogo from "../../assets/logos/Datadog.png";
import pfizerLogo from "../../assets/logos/pfizer.png";
import truistLogo from "../../assets/logos/Truist.png";

import lilyPad1 from "../../assets/stickers/Highest_Priority_LilyPad.png";
import lilyPad2 from "../../assets/stickers/Second_Priority_LilyPad.png";
import lilyPad3 from "../../assets/stickers/Third_Priority_LilyPad.png";

import BG from "../../assets/Middle_backgrounds.jpeg";
import mobileBaseBg from "../../assets/background_mobile.webp";
import sponsorsTopMobileBg from "../../assets/sponsors_bg_mobile.webp";

interface Sponsor {
  name: string;
  logo: string;
  priority: 1 | 2 | 3;
  /** Optional custom size classes to fine-tune specific logos */
  logoClass?: string;
}

const sponsors: Sponsor[] = [
  {
    name: "Akamai",
    logo: akamaiLogo,
    priority: 1,
    logoClass: "max-h-14 max-w-24 sm:max-h-16 sm:max-w-28 md:max-h-18 md:max-w-30",
  },
  {
    name: "Assurant",
    logo: assLogo,
    priority: 1,
    logoClass: "max-h-9 max-w-14 sm:max-h-10 sm:max-w-16 md:max-h-11 md:max-w-18",
  },
  { name: "BNY", logo: bnyLogo, priority: 2 },
  {
    name: "Chevron",
    logo: chevronLogo,
    priority: 1,
    logoClass: "max-h-9 max-w-14 sm:max-h-10 sm:max-w-16 md:max-h-11 md:max-w-18",
  },
  {
    name: "Datadog",
    logo: datadogLogo,
    priority: 2,
    logoClass: "max-h-8 max-w-12 sm:max-h-9 sm:max-w-14 md:max-h-10 md:max-w-16",
  },
  {
    name: "Ford",
    logo: fordLogo,
    priority: 1,
    logoClass: "max-h-14 max-w-24 sm:max-h-16 sm:max-w-28 md:max-h-18 md:max-w-30",
  },
  { name: "Google", logo: googleLogo, priority: 3 },
  { name: "Microsoft", logo: microsoftLogo, priority: 3 },
  { name: "Pfizer", logo: pfizerLogo, priority: 2 },
  { name: "Truist", logo: truistLogo, priority: 3 },
  { name: "UKG", logo: ukgLogo, priority: 2 },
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

export default function Sponsors() {
  // Shuffled once when the page loads (not on every re-render)
  const pond = useMemo(() => shuffle(sponsors), []);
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
    ? undefined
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
        <ul className="flex max-w-[52rem] flex-wrap items-center justify-center gap-x-4 gap-y-5 px-4 sm:gap-6 sm:px-6 md:gap-x-10 md:gap-y-8">
          {pond.map((sponsor, i) => {
            const mobileScatter = mobileScatterClasses[i % mobileScatterClasses.length];
            const desktopStagger = i % 2 === 1 ? "md:translate-y-5" : "md:translate-y-0";

            return (
              <li
                key={sponsor.name}
                className={`relative flex items-center justify-center p-4 ${
                  padSizeByPriority[sponsor.priority]
                } ${mobileScatter} ${desktopStagger}`}
              >
                <img
                  src={lilyPads[sponsor.priority]}
                  alt=""
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none object-contain"
                />
                <img
                  src={sponsor.logo}
                  alt={sponsor.name}
                  className={`relative z-10 object-contain ${
                    sponsor.logoClass ?? logoSizeByPriority[sponsor.priority]
                  }`}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}