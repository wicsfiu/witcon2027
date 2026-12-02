import { FaDiscord, FaInstagram, FaLinkedin } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="border-t border-white/15 bg-[#170922] px-4 py-10 font-kurale text-cream shadow-lg sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center text-center">
        <h2 className="font-display text-2xl font-bold">
          Stay Up To Date with our News and Notifications!
        </h2>

        <div className="mt-4 flex items-center justify-center gap-5">
          <a
            href="https://instagram.com/wicsfiu"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Instagram"
            className="text-cream/90 transition-colors hover:text-medium-pink"
          >
            <FaInstagram className="h-6 w-6" />
          </a>

          <a
            href="https://www.linkedin.com/company/wicsatfiu/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="text-cream/90 transition-colors hover:text-medium-pink"
          >
            <FaLinkedin className="h-6 w-6" />
          </a>

          <a
            href="https://discord.com/invite/H6pDQz5hMY"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Discord"
            className="text-cream/90 transition-colors hover:text-medium-pink"
          >
            <FaDiscord className="h-6 w-6" />
          </a>
        </div>

        <div className="mt-6 w-full border-t border-white/15 pt-4 font-arima text-[11px] text-cream/80 sm:mt-8 sm:pt-5">
          © 2027 WiTCON. All rights reserved.
        </div>
      </div>
    </footer>
  );
}