import rightArrow from '/images/footer/right-arrow.avif';
import googleplay from '/images/features/gooleplay.avif';
import amazon from '/images/features/amazon .avif';
import apple from '/images/features/apple.avif';

const FooterRoutes = [
  {
    head: 'Quick links',
    links: [
      { name: 'Home', route: '/' },
      { name: 'About Us', route: '/about/about' },
    ],
  },
  {
    head: 'IMPORTANT LINKS',
    links: [
      { name: 'Privacy Policy', route: '/about/privacy-policy' },
      { name: 'Refund Policy', route: '/about/refund-policy' },
      { name: 'Terms of use', route: '/terms' },
      { name: 'Cookies Policy', route: '/cookies-policy' },
    ],
  },
  {
    head: 'OTHERS',
    links: [
      { name: 'Track your Order', route: '/track-your-order' },
      { name: "FAQ's", route: '/faq' },
      { name: 'Blog', route: '/blog' },
    ],
  },
  {
    head: 'CONTACT US',
    links: [
      // { name: 'About Us', route: '/about-us' },
      { name: 'Works', route: '/works' },
      { name: 'Contacts', route: '/contact' },
    ],
  },
];

const availableOn = [
  { label: 'Google Play', asset: googleplay },
  { label: 'Amazon', asset: amazon },
  { label: 'Apple', asset: apple },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const legalLinks = FooterRoutes.find((route) => route.head === 'IMPORTANT LINKS');

  return (
    <footer className="w-full bg-[#020817] text-white">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-12 px-4 py-12 sm:px-10 sm:py-16">
        {/* CTA */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#1E6EE7] to-[#023A8E] p-6 text-white sm:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-center">
            <div className="flex-1 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
                Dedicated support
              </p>
              <h3 className="text-2xl font-semibold leading-tight sm:text-3xl">
                Do you need help?
              </h3>
              <p className="text-sm text-white/80 sm:text-base">
                Gain clarity around our services, what to expect from the onboarding process, and
                how VahanQR can streamline tracking, deliveries, and communication for your team.
              </p>
            </div>
            <button
              type="button"
              className="group inline-flex items-center justify-center gap-3 rounded-full border border-white/30 bg-white/10 px-6 py-3 text-sm font-medium backdrop-blur transition-all hover:bg-white hover:text-[#0b2b66]"
            >
              <span>Get consultation</span>
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white/20 transition-colors group-hover:bg-[#0b2b66]">
                <img alt="" className="h-3" src={rightArrow} />
              </span>
            </button>
          </div>
          <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -right-12 h-48 w-48 rounded-full bg-white/20 blur-[110px]" />
        </section>

        {/* Navigation + Platforms */}
        <section className="grid gap-10 text-sm text-white/70 md:grid-cols-[1.7fr_repeat(4,minmax(0,1fr))]">
          <div className="space-y-6">
            <div>
              <p className="text-lg font-semibold text-white">VahanQR</p>
              <p className="mt-3 text-sm">
                Purpose-built tools, transparent workflows, and responsive talent so you can run
                operations with confidence from quote to doorstep.
              </p>
            </div>
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-white/50">
                Now order from
              </p>
              <div className="flex flex-wrap gap-3">
                {availableOn.map((platform) => (
                  <img
                    alt={platform.label}
                    width={120}
                    className="object-contain"
                    src={platform.asset}
                  />
                ))}
              </div>
            </div>
          </div>
          {FooterRoutes.map((routes) => (
            <div key={routes.head} className="space-y-3">
              <p className="text-xs font-semibold uppercase text-white/50">{routes.head}</p>
              <div className="flex flex-col gap-2 text-sm text-white/80">
                {routes.links.map((links) => {
                  return (
                    <a
                      key={links.name}
                      className="transition-colors hover:text-white"
                      href={links.route}
                    >
                      {links.name}
                    </a>
                  );
                })}
              </div>
            </div>
          ))}
        </section>

        {/* Footer base */}
        <section className="flex flex-col gap-4 border-t border-white/10 pt-6 text-xs text-white/60 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; {currentYear} VahanQR. All rights reserved.</p>
          <div className="flex flex-wrap gap-4">
            {legalLinks?.links.map((link) => (
              <a
                key={`legal-${link.name}`}
                className="transition-colors hover:text-white"
                href={link.route}
              >
                {link.name}
              </a>
            ))}
          </div>
        </section>
      </div>
    </footer>
  );
};

export default Footer;
