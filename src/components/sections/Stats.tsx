import landingBackground from "../../assets/Middle_backgrounds.jpeg";
import stats from "../../assets/Stats.png";

export default function Stats() {
  const otherStats = [
    { value: "500+", label: "Attendees" },
    { value: "700+", label: "Resumes submitted" },
    {value: "14", label: "Florida institutions represented"},
    { value: "913", label: "Registrations" },
  ];

  return (
    <section
      className="mx-auto flex w-full flex-col items-center py-16 pb-6 md:py-24 md:pb-12 aspect-9/16 md:aspect-1530/500 -mt-15 -mb-15"
      style={{ backgroundImage: `url(${landingBackground})`, backgroundSize: "cover", backgroundPosition: "center" }}
    >
      <h2 className="mb-6 hidden text-center font-the-seasons text-4xl text-hot-pink md:block lg:text-6xl">
        Statistics
      </h2>

      <div className="relative flex w-full max-w-2xl flex-col items-center">
        <div className="w-full px-6 py-8 sm:px-12 md:px-16 md:py-12">

          {/* Top row: 70% (left) + image (right) */}
          <div className="grid grid-cols-2 items-center gap-6 md:gap-5 -mt-5">
            <p className="font-arima text-sm leading-snug tracking-wide text-yellow sm:text-base md:text-lg text-center">
              <span className="block font-semibold text-3xl md:text-5xl">70%</span>
              Women attendees
            </p>

            <img
              src={stats}
              alt="Pie chart: 70% of attendees are women"
              className="w-32 md:w-44 justify-self-center h-auto pointer-events-none select-none"
            />
          </div>

          {/* Remaining stats */}
          <div className="mt-8 grid grid-cols-2 gap-x-6 gap-y-5 sm:mt-10 md:mt-12 md:gap-x-10">
            {otherStats.map((stat) => (
              <p
                key={stat.label}
                className=" text-center font-arima text-sm leading-snug tracking-wide text-[#013D32] sm:text-base md:text-lg"
              >
                <span className="block font-semibold">{stat.value}</span>
                {stat.label}
              </p>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}