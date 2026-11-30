import { useMemo } from "react";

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

interface Sponsor {
  name: string;
  logo: string;
  priority: 1 | 2 | 3;
  /** How far down the pad the logo sits (tweak per logo) */
  logoTop: string;
}

const sponsors: Sponsor[] = [
  { name: "Akamai",    logo: akamaiLogo,    priority: 1, logoTop: "20%" },
  { name: "Assurant",  logo: assLogo,       priority: 1, logoTop: "25%" },
  { name: "BNY",       logo: bnyLogo,       priority: 2, logoTop: "25%" },
  { name: "Chevron",   logo: chevronLogo,   priority: 1, logoTop: "15%" },
  { name: "Datadog",   logo: datadogLogo,   priority: 2, logoTop: "10%" },
  { name: "Ford",      logo: fordLogo,      priority: 1, logoTop: "15%" },
  { name: "Google",    logo: googleLogo,    priority: 3, logoTop: "25%" },
  { name: "Microsoft", logo: microsoftLogo, priority: 3, logoTop: "20%" },
  { name: "Pfizer",    logo: pfizerLogo,    priority: 2, logoTop: "25%" },
  { name: "Truist",    logo: truistLogo,    priority: 3, logoTop: "15%" },
  { name: "UKG",       logo: ukgLogo,       priority: 2, logoTop: "25%" },
];

const lilyPads = { 1: lilyPad1, 2: lilyPad2, 3: lilyPad3 };

function shuffle<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export default function Sponsors() {
  // Shuffled once when the page loads (not on every re-render)
  const pond = useMemo(() => shuffle(sponsors), []);

  return (
    <section
      className="mx-auto flex w-full flex-col items-center py-16 md:aspect-1536/1065 md:py-24"
      style={{ backgroundImage: `url(${BG})`, backgroundSize: "100% auto" }}
    >
      <h2 className="mb-8 text-center font-the-seasons text-4xl tracking-wide text-hot-pink md:mb-12 md:text-5xl">
        Past Sponsors
      </h2>

      <ul className="flex max-w-[52rem] flex-wrap justify-center gap-6 px-6 md:gap-x-10 md:gap-y-8">
        {pond.map((sponsor, i) => (
          <li
            key={sponsor.name}
            // Every other pad sits a little lower so it feels like a pond
            className={`relative h-36 w-36 sm:h-40 sm:w-40 md:h-44 md:w-44 ${
              i % 2 === 1 ? "translate-y-3 md:translate-y-5" : ""
            }`}
          >
            <img
              src={lilyPads[sponsor.priority]}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full select-none"
            />
            <img
              src={sponsor.logo}
              alt={sponsor.name}
              className="absolute left-1/2 h-25 w-25 -translate-x-1/2 object-contain"
              style={{ top: sponsor.logoTop }}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}