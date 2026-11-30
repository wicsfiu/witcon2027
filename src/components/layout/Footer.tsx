import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#170922] px-4 py-10 font-kurale text-white shadow-lg sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 md:grid-cols-3">
          {/* Brand */}
          <div>
            <h2 className="font-display text-2xl font-bold text-white">
              WiTCON 2027
            </h2>

            <p className="mt-2 max-w-sm font-arima text-xs leading-relaxed text-white/85">
              Women in Technology Conference hosted by Women in Computer Science at Florida
              International University.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="font-the-seasons text-sm font-bold text-white sm:text-base">
              Explore
            </h3>

            <nav className="mt-2.5 flex flex-col gap-1.5 font-arima text-xs">
              <Link
                to="/"
                className="w-fit text-white/90 transition-colors hover:text-medium-pink"
              >
                Home
              </Link>

              {/* <Link
                to="/our-story"
                className="w-fit text-white/90 transition-colors hover:text-medium-pink"
              >
                About
              </Link> */}

              <Link
                to="/registration"
                className="w-fit text-white/90 transition-colors hover:text-medium-pink"
              >
                Registration
              </Link>
            </nav>
          </div>

          {/* Social */}
          <div>
            <h3 className="font-the-seasons text-sm font-bold text-white sm:text-base">
              Connect
            </h3>

            <div className="mt-2.5 flex flex-col gap-1.5 font-arima text-xs">
              <a
                href="https://instagram.com/wicsfiu"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-white/90 transition-colors hover:text-medium-pink"
              >
                Instagram
              </a>

              <a
                href="https://www.linkedin.com/company/wicsatfiu/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-fit text-white/90 transition-colors hover:text-medium-pink"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-6 border-t border-white/15 pt-4 text-center font-arima text-[11px] text-white/80 sm:mt-8 sm:pt-5 sm:text-left">
          © 2027 WiTCON. All rights reserved.
        </div>
      </div>
    </footer>
  );
}