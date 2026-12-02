import type { CSSProperties } from "react";
import mobileBaseBg from "../../assets/background_mobile.webp";
import desktopBaseBg from "../../assets/Middle_backgrounds.jpeg";
import pieChartImg from "../../assets/Stats.png";
import Header from "../text/Header";

export default function Stats() {
  const otherStats = [
    { value: "500+", label: "Attendees" },
    { value: "700+", label: "Resumes Submitted" },
    { value: "14", label: "Florida Institutions Represented" },
    { value: "913", label: "Registrations" },
  ];

  const sectionStyles = {
    "--bg-mobile": `url(${mobileBaseBg})`,
    "--bg-desktop": `url(${desktopBaseBg})`,
  } as CSSProperties;

  return (
    <section
      className="mx-auto w-full bg-[image:var(--bg-mobile)]  md:bg-[image:var(--bg-desktop)] bg-cover bg-top bg-no-repeat py-14 md:py-24"
      style={sectionStyles}
    >
      <div className="mx-auto max-w-6xl px-6 md:px-12">
        {/* Heading in Burgundy */}
        <h2 className="mb-10 text-center font-the-seasons text-3xl text-burgundy md:mb-14 md:text-5xl lg:text-6xl">
          Statistics
        </h2>

        {/* Main Content: Stacked on mobile, side-by-side on desktop */}
        <div className="grid grid-cols-1 items-center gap-12 md:grid-cols-12 md:gap-10">
          {/* Left / Top: 70% Women Attendees + Pie Chart */}
          <div className="flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-6 md:col-span-5 md:flex-col md:gap-5">
            <img
              src={pieChartImg}
              alt="Pie chart showing 70% women attendees"
              className="pointer-events-none h-auto w-32 select-none sm:w-36 md:w-44"
            />

            <p className="text-center font-arima leading-snug tracking-wide text-[#013D32]">
              <span className="block text-4xl font-bold md:text-5xl">70%</span>
              <span className="text-base font-medium sm:text-lg md:text-xl">
                Women attendees
              </span>
            </p>
          </div>

          {/* Right / Bottom: 4 Stats in a clean 2x2 text grid */}
          <div className="mx-auto w-full max-w-xl md:col-span-7">
            <div className="grid grid-cols-2">
              {otherStats.map((stat, index) => {
                const isLeftCol = index % 2 === 0;
                const isTopRow = index < 2;

                return (
                  <div
                    key={stat.label}
                    className={`flex flex-col items-center justify-center px-4 py-6 text-center sm:px-6 sm:py-8 ${
                      isLeftCol ? "border-r border-[#013D32]/25" : ""
                    } ${isTopRow ? "border-b border-[#013D32]/25" : ""}`}
                  >
                    <span className="block font-the-seasons text-4xl font-semibold text-[#013D32] sm:text-5xl md:text-6xl">
                      {stat.value}
                    </span>
                    <span className="mt-1.5 font-arima text-xs leading-snug tracking-wide text-[#013D32] sm:text-sm md:text-base">
                      {stat.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}