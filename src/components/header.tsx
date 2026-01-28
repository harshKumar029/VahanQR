import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useRef, useCallback, memo } from 'react';
import { ChevronDownIcon, Menu, X } from 'lucide-react';

type NavLink = {
  label: string;
  route: string;
  description: string | undefined;
};

const solutionLinks: NavLink[] = [
  {
    label: 'Car Parking Tag',
    route: '/car_parking_tag',
    description: 'Windshield-friendly QR tag for cars, SUVs, and taxis.',
  },
  {
    label: 'Bike Parking Tag',
    route: '/bike_parking_tag',
    description: 'Compact NFC QR tag that hugs your scooters and bikes.',
  },
];

const AboutLinks: NavLink[] = [
  {
    label: 'shop',
    route: 'about/shop',
    description:
      'Explore our complete range of products designed to meet your everyday needs with quality and reliability.',
  },
  {
    label: 'privacy policy',
    route: 'about/privacy-policy',
    description:
      'Learn how we collect, use, and protect your personal information to ensure your privacy and security.',
  },
  {
    label: 'about us',
    route: 'about/about',
    description: 'Discover who we are, our mission, values, and the story behind our brand.',
  },
  {
    label: 'refund policy',
    route: 'about/refund-policy',
    description:
      'Understand our refund and return process, including eligibility, timelines, and terms.',
  },
  {
    label: 'contact',
    route: '/contact',
    description: 'Get in touch with us for support, inquiries, or feedback—we’re here to help you.',
  },
];

const navLinks: NavLink[] = [
  {
    label: 'Updates',
    route: '/updates',
    description: 'Stay informed with the latest product updates, announcements, and improvements.',
  },
  {
    label: 'How to?',
    route: '/howto',
    description: 'Step-by-step guides and tutorials to help you get the most out of our platform.',
  },
];

// Memoized dropdown menu component
const DropdownMenu = memo(
  ({
    links,
    isOpen,
    onClose,
    pathname,
    type = 'solution',
  }: {
    links: NavLink[];
    isOpen: boolean;
    onClose: () => void;
    pathname: string;
    type?: 'solution' | 'about';
  }) => {
    if (!isOpen) return null;

    return (
      <div
        className="absolute left-0 top-full mt-3 rounded-2xl border border-slate-100 bg-white shadow-[0_20px_70px_rgba(15,23,42,0.12)] p-3"
        style={{ width: type === 'solution' ? '18rem' : '14rem' }}
      >
        {links.map((link) => {
          const active = pathname.includes(link.route);
          return (
            <Link
              key={link.route}
              to={link.route}
              onClick={onClose}
              className={`flex flex-col gap-1 rounded-xl px-4 py-3 transition-all ${
                active ? 'bg-[#F0F6FF] text-[#004BFF]' : 'text-[#1F2933] hover:bg-[#F8FAFF]'
              }`}
            >
              <span
                className={`${type === 'solution' ? 'text-base' : 'text-sm capitalize'} font-semibold`}
              >
                {link.label}
              </span>
              {link.description && (
                <span className="text-xs text-[#6B7280]">{link.description}</span>
              )}
            </Link>
          );
        })}
      </div>
    );
  },
);

DropdownMenu.displayName = 'DropdownMenu';

// Memoized mobile menu component
const MobileMenu = memo(
  ({
    isOpen,
    onClose,
    pathname,
    isSolutionOpen,
    isAboutOpen,
    toggleSolution,
    toggleAbout,
  }: {
    isOpen: boolean;
    onClose: () => void;
    pathname: string;
    isSolutionOpen: boolean;
    isAboutOpen: boolean;
    toggleSolution: () => void;
    toggleAbout: () => void;
  }) => {
    if (!isOpen) return null;

    const isActive = (route: string) => pathname === route;

    return (
      <>
        <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40" onClick={onClose} />
        <div className="md:hidden relative z-50 px-4 pb-6">
          <div className="rounded-3xl border border-gray-100 bg-white shadow-xl px-4 py-6 space-y-2">
            <div className="border-b border-gray-100 pb-4">
              <button
                type="button"
                className="flex w-full items-center justify-between text-base font-semibold text-[#0F172A]"
                onClick={toggleAbout}
              >
                <span>About</span>
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform ${isAboutOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isAboutOpen && (
                <div className="mt-3 space-y-3 pl-3 border-l border-gray-100">
                  {AboutLinks.map((link) => (
                    <Link
                      key={link.route}
                      to={link.route}
                      onClick={onClose}
                      className="block text-sm text-[#4B5563]"
                    >
                      <span className="block font-semibold text-[#0F172A]">{link.label}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div className="border-b border-gray-100 pb-4">
              <button
                type="button"
                className="flex w-full items-center justify-between text-base font-semibold text-[#0F172A]"
                onClick={toggleSolution}
              >
                <span>Solution</span>
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform ${isSolutionOpen ? 'rotate-180' : ''}`}
                />
              </button>
              {isSolutionOpen && (
                <div className="mt-3 space-y-3 pl-3 border-l border-gray-100">
                  {solutionLinks.map((link) => (
                    <Link
                      key={link.route}
                      to={link.route}
                      onClick={onClose}
                      className="block text-sm text-[#4B5563]"
                    >
                      <span className="block font-semibold text-[#0F172A]">{link.label}</span>
                      <span className="text-xs">{link.description}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.route}
                to={link.route}
                className={`block rounded-2xl px-3 py-3 text-base font-medium transition-colors ${
                  isActive(link.route)
                    ? 'bg-[#F0F6FF] text-[#004BFF]'
                    : 'text-[#0F172A] hover:bg-gray-50'
                }`}
                onClick={onClose}
              >
                {link.label}
              </Link>
            ))}

            <div className="pt-4 space-y-3">
              <Link
                to="/login"
                onClick={onClose}
                className="flex items-center justify-center rounded-full border border-[#E5E7EB] px-4 py-3 text-sm font-semibold text-[#0F172A]"
              >
                Login
              </Link>
              <Link
                to="/signup"
                onClick={onClose}
                className="flex items-center justify-center rounded-full bg-[#004BFF] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-500/30"
              >
                Get your tag
              </Link>
            </div>
          </div>
        </div>
      </>
    );
  },
);

MobileMenu.displayName = 'MobileMenu';

const Header = () => {
  const location = useLocation();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSolutionDropdownOpen, setIsSolutionDropdownOpen] = useState(false);
  const [isAboutDropdownOpen, setIsAboutDropdownOpen] = useState(false);
  const [isMobileSolutionOpen, setIsMobileSolutionOpen] = useState(false);
  const [isMobileAboutOpen, setIsMobileAboutOpen] = useState(false);
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const dropdownSolutionRef = useRef<HTMLDivElement | null>(null);
  const dropdownAboutRef = useRef<HTMLDivElement | null>(null);

  const isActive = useCallback((route: string) => location.pathname === route, [location.pathname]);

  // Throttled scroll handler
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setIsScrolled(window.scrollY > 10);
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click outside handler
  useEffect(() => {
    if (!isSolutionDropdownOpen && !isAboutDropdownOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Node;
      const clickedOutsideSolution =
        dropdownSolutionRef.current && !dropdownSolutionRef.current.contains(target);
      const clickedOutsideAbout =
        dropdownAboutRef.current && !dropdownAboutRef.current.contains(target);

      if (clickedOutsideSolution && clickedOutsideAbout) {
        setIsSolutionDropdownOpen(false);
        setIsAboutDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isSolutionDropdownOpen, isAboutDropdownOpen]);

  // Reset mobile menu state
  useEffect(() => {
    if (!isMobileMenuOpen) {
      setIsMobileSolutionOpen(false);
      setIsMobileAboutOpen(false);
    }
  }, [isMobileMenuOpen]);

  // Memoized callbacks
  const toggleSolutionDropdown = useCallback(() => {
    setIsAboutDropdownOpen(false);
    setIsSolutionDropdownOpen((prev) => !prev);
  }, []);

  const toggleAboutDropdown = useCallback(() => {
    setIsSolutionDropdownOpen(false);
    setIsAboutDropdownOpen((prev) => !prev);
  }, []);

  const closeSolutionDropdown = useCallback(() => setIsSolutionDropdownOpen(false), []);
  const closeAboutDropdown = useCallback(() => setIsAboutDropdownOpen(false), []);
  const closeMobileMenu = useCallback(() => setIsMobileMenuOpen(false), []);
  const toggleMobileSolution = useCallback(() => setIsMobileSolutionOpen((prev) => !prev), []);
  const toggleMobileAbout = useCallback(() => setIsMobileAboutOpen((prev) => !prev), []);

  const headerBaseClass =
    'bg-white/90 backdrop-blur-lg shadow-lg fixed top-0 left-1/2 -translate-x-1/2 z-50 w-full max-w-7xl transition-all duration-300';
  const headerStateClass = isScrolled
    ? 'bg-white/90 backdrop-blur-lg shadow-lg border border-white/50 md:rounded-full md:mt-6'
    : 'bg-transparent border border-transparent md:rounded-full md:mt-6';

  return (
    <header className={`${headerBaseClass} ${headerStateClass}`}>
      <div className="header-container">
        <div className="flex items-center justify-between md:py-3 py-4 px-4">
          <Link to="/" className="flex items-center relative" aria-label="Go to homepage">
            <img
              src="../../public/VahanOR-logo.svg"
              alt="VahanQR Logo"
              fetchPriority="high"
              loading="eager"
              width="112"
              height="28"
              className={`h-7 transition-opacity duration-300 ${
                isSearchExpanded ? 'opacity-0' : 'opacity-100'
              }`}
            />
            <img
              src="logo.svg"
              alt="VahanQR Logo Condensed"
              fetchPriority="high"
              loading="eager"
              width="112"
              height="28"
              className={`h-7 absolute top-0 left-0 transition-opacity duration-300 ${
                isSearchExpanded ? 'opacity-100' : 'opacity-0'
              }`}
            />
          </Link>

          <nav className="hidden md:flex items-center gap-6 lg:gap-8 text-sm font-medium text-[#1F2A37]">
            <div className="relative" ref={dropdownSolutionRef}>
              <button
                type="button"
                onClick={toggleSolutionDropdown}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-colors ${
                  isSolutionDropdownOpen ||
                  location.pathname.includes('/car_parking_tag') ||
                  location.pathname.includes('/bike_parking_tag')
                    ? 'text-[#004BFF] bg-[#E8F1FF]'
                    : 'text-[#1F2A37] hover:text-[#004BFF]'
                }`}
                aria-expanded={isSolutionDropdownOpen}
                aria-haspopup="true"
              >
                Solution
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isSolutionDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <DropdownMenu
                links={solutionLinks}
                isOpen={isSolutionDropdownOpen}
                onClose={closeSolutionDropdown}
                pathname={location.pathname}
                type="solution"
              />
            </div>

            <div className="relative" ref={dropdownAboutRef}>
              <button
                type="button"
                onClick={toggleAboutDropdown}
                className={`inline-flex items-center gap-1 px-3 py-2 rounded-full transition-colors ${
                  isAboutDropdownOpen || location.pathname.includes('/about')
                    ? 'text-[#004BFF] bg-[#E8F1FF]'
                    : 'text-[#1F2A37] hover:text-[#004BFF]'
                }`}
                aria-expanded={isAboutDropdownOpen}
                aria-haspopup="true"
              >
                About
                <ChevronDownIcon
                  className={`h-4 w-4 transition-transform duration-200 ${
                    isAboutDropdownOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <DropdownMenu
                links={AboutLinks}
                isOpen={isAboutDropdownOpen}
                onClose={closeAboutDropdown}
                pathname={location.pathname}
                type="about"
              />
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.route}
                to={link.route}
                className={`relative px-1 py-2 transition-colors ${
                  isActive(link.route) ? 'text-[#004BFF] font-semibold' : 'text-[#1F2A37]'
                } hover:text-[#004BFF]`}
              >
                {link.label}
                {isActive(link.route) && (
                  <span className="absolute -bottom-1 left-0 h-0.5 w-full rounded-full bg-[#004BFF]" />
                )}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="sm:hidden flex items-center">
              {!isSearchExpanded ? (
                <button
                  type="button"
                  className="h-8 w-8 flex justify-center items-center"
                  onClick={() => setIsSearchExpanded(true)}
                  aria-label="Open search"
                >
                  <svg
                    className="w-5 h-5 text-[#3B3B3B]"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                </button>
              ) : (
                <div className="flex items-center gap-2 border border-gray-200 px-2 py-1.5 rounded-full bg-gray-50 transition-all duration-300">
                  <svg
                    className="w-4 h-4 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                    />
                  </svg>
                  <input
                    className="outline-none bg-transparent text-sm placeholder-gray-400 w-32"
                    placeholder="Search..."
                    autoFocus
                    onBlur={() => setIsSearchExpanded(false)}
                    aria-label="Search"
                  />
                  <button
                    type="button"
                    onClick={() => setIsSearchExpanded(false)}
                    className="text-gray-400 hover:text-gray-600"
                    aria-label="Close search"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              )}
            </div>

            <Link
              to="/login"
              className="hidden md:inline-flex items-center gap-2 rounded-full border border-[#E5E7EB] px-4 py-2 text-sm font-semibold text-[#1F2A37] hover:border-[#004BFF] hover:text-[#004BFF] transition-colors"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                />
              </svg>
              Login
            </Link>

            <Link
              to="/signup"
              className="hidden md:inline-flex items-center justify-center rounded-full bg-[#004BFF] px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition-colors hover:bg-[#0037c4]"
            >
              Get your tag
            </Link>

            <button
              type="button"
              className="md:hidden h-8 w-8 flex justify-center items-center"
              onClick={() => setIsMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle mobile menu"
              aria-expanded={isMobileMenuOpen}
            >
              {isMobileMenuOpen ? (
                <X className="w-6 h-6 text-brand-text" />
              ) : (
                <Menu className="w-6 h-6 text-brand-text" />
              )}
            </button>
          </div>
        </div>

        <MobileMenu
          isOpen={isMobileMenuOpen}
          onClose={closeMobileMenu}
          pathname={location.pathname}
          isSolutionOpen={isMobileSolutionOpen}
          isAboutOpen={isMobileAboutOpen}
          toggleSolution={toggleMobileSolution}
          toggleAbout={toggleMobileAbout}
        />
      </div>
    </header>
  );
};

export default memo(Header);
