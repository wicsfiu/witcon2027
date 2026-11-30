import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { signOut } from '../../data/auth';
import { hasRegistration } from '../../data/registration';
import witcon27Logo from '../../assets/stickers/witcon27.svg';

const publicLinks = [
  { label: 'Home', path: '/' },
  // { label: 'Our Story', path: '/our-story' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [hasProfile, setHasProfile] = useState(false);
  const [logoutError, setLogoutError] = useState('');
  const { session, loading } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 1000);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    let active = true;

    if (!session?.user.id) {
      setHasProfile(false);
      return () => {
        active = false;
      };
    }

    void hasRegistration(session.user.id)
      .then((exists) => {
        if (active) setHasProfile(exists);
      })
      .catch(() => {
        if (active) setHasProfile(false);
      });

    return () => {
      active = false;
    };
  }, [session?.user.id]);

  const navLinks = session
    ? [
        ...publicLinks,
        ...(hasProfile
          ? [{ label: 'Profile', path: '/profile' }]
          : [{ label: 'Registration', path: '/registration' }]),
      ]
    : publicLinks;

  const linkClass =
    'inline-flex items-center justify-center rounded-full px-4 py-2 text-[1.0002rem] font-kurale font-bold leading-5 text-white transition-colors hover:scale-105 hover:text-medium-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60';

  const mobileLinkClass =
    'flex w-full items-center justify-between rounded-2xl px-4 py-3 text-left font-kurale text-base font-bold tracking-wide text-white transition-all hover:bg-white/15 hover:text-medium-pink active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60';

  function closeMenu() {
    setIsOpen(false);
    setLogoutError('');
  }

  async function handleLogout() {
    setLogoutError('');

    try {
      await signOut();
      closeMenu();
      setHasProfile(false);
      navigate('/', { replace: true });
    } catch {
      setLogoutError('Could not log out. Please try again.');
    }
  }

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-300 ${
        isScrolled && !isOpen
          ? 'border-white/15 bg-[#170922]/35 shadow-lg backdrop-blur-lg'
          : 'border-white/10 bg-[#170922]'
      }`}
    >
      <nav
        className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-6 md:px-3 lg:px-4"
        aria-label="Main navigation"
      >
        <Link
          to="/"
          onClick={closeMenu}
          className="ml-2 shrink-0 md:ml-6"
        >
          <img
            src={witcon27Logo}
            alt="WiTCON 2027 Logo"
            className="h-20 w-25"
          />
          <span className="sr-only">Home</span>
        </Link>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-2 md:flex">
          {navLinks.map((link) => (
            <Link key={link.path} to={link.path} className={linkClass}>
              {link.label}
            </Link>
          ))}

          {!loading &&
            (session ? (
              <button
                type="button"
                onClick={handleLogout}
                className={linkClass}
              >
                Log out
              </button>
            ) : (
              <Link to="/login" className={linkClass}>
                Register
              </Link>
            ))}
        </div>

        {/* Mobile hamburger button */}
        <button
          type="button"
          onClick={() => setIsOpen((current) => !current)}
          aria-expanded={isOpen}
          aria-controls="mobile-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white shadow-sm backdrop-blur-md transition-all hover:bg-white/20 active:scale-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 md:hidden"
        >
          <span className="sr-only">
            {isOpen ? 'Close menu' : 'Open menu'}
          </span>
          <div className="relative flex h-5 w-5 flex-col items-center justify-center">
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                isOpen ? 'translate-y-0.5 rotate-45' : '-translate-y-1.5'
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-200 ease-out ${
                isOpen ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <span
              className={`block h-0.5 w-5 rounded-full bg-current transition-all duration-300 ease-out ${
                isOpen ? '-translate-y-0.5 -rotate-45' : 'translate-y-1.5'
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile navigation dropdown */}
      {isOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-white/15 bg-[#170922]/95 px-5 pt-3 pb-5 shadow-xl backdrop-blur-xl md:hidden"
        >
          <div className="mx-auto flex max-w-7xl flex-col gap-1.5">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={mobileLinkClass}
                onClick={closeMenu}
              >
                {link.label}
              </Link>
            ))}

            <div className="my-1 border-t border-white/15" />

            {!loading &&
              (session ? (
                <button
                  type="button"
                  onClick={handleLogout}
                  className={mobileLinkClass}
                >
                  Log out
                </button>
              ) : (
                <Link
                  to="/login"
                  onClick={closeMenu}
                  className="mt-1 flex w-full items-center justify-center rounded-full bg-pink px-5 py-2.5 text-center font-kurale text-base font-bold tracking-wide text-white shadow-md transition hover:bg-hot-pink active:scale-[0.99]"
                >
                  Register
                </Link>
              ))}

            {logoutError && (
              <p
                role="alert"
                className="px-4 py-2 font-arima text-xs text-red-200 sm:text-sm"
              >
                {logoutError}
              </p>
            )}
          </div>
        </div>
      )}

      {logoutError && !isOpen && (
        <p
          role="alert"
          className="border-t border-white/15 px-4 py-2 text-center font-arima text-xs text-red-200 sm:text-sm"
        >
          {logoutError}
        </p>
      )}
    </header>
  );
}