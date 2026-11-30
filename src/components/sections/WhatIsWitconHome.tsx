import type { CSSProperties } from "react";
import { Link } from "react-router-dom";
import Carousel from "../Carousel";
import mobileBaseBg from "../../assets/background_mobile.webp";

export default function WhatIsWitconHome() {
  const sectionStyles = {
    "--bg-mobile": `url(${mobileBaseBg})`,
  } as CSSProperties;

  return (
    <section
      style={sectionStyles}
      className="mx-auto w-full bg-[image:var(--bg-mobile)] bg-cover bg-top bg-no-repeat md:bg-none md:bg-transparent"
    >
      <div className="mx-auto max-w-6xl px-6 pt-16 pb-12 md:px-16 md:pt-24 md:pb-0">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-2 md:items-start md:gap-16">
          {/* Mobile Title */}
          <h2 className="text-center font-the-seasons text-3xl text-burgundy md:hidden">
            What is WiTCON?
          </h2>

          {/* Carousel */}
          <Carousel />

          {/* Text & CTA */}
          <div className="flex flex-col items-center md:items-start md:pt-8">
            <h2 className="hidden font-the-seasons text-4xl text-burgundy md:block lg:text-5xl">
              What is WiTCON?
            </h2>

            <p className="mt-2 max-w-xs text-center font-arima text-sm leading-relaxed tracking-wide text-[#1E3504] md:mt-4 md:max-w-md md:text-left md:text-base">
              Women in Technology Conference (WiTCON) is FIU’s premier student-led
              conference celebrating women and underrepresented groups in tech.
              Join us for a full day of inspiring keynotes, hands-on workshops,
              networking, and career opportunities.
            </p>

            <Link
              to="/login"
              className="mt-8 inline-block rounded-full bg-pink px-12 py-2.5 font-arima text-sm tracking-wide text-white shadow-md transition hover:bg-hot-pink md:self-start"
            >
              Register Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}