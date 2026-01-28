import googleplay from '@/assets/images/availableOn/gooleplay.png';
import amazon from '@/assets/images/availableOn/amazon.svg';
import apple from '@/assets/images/availableOn/apple.png';

type Platform = {
  name: string;
  type: string;
  tagline: string;
  badge?: string;
  image?: string;
  initials?: string;
  accent: string;
};

const platforms: Platform[] = [
  {
    name: 'Blinkit Instant',
    type: 'Quick commerce',
    tagline: '15-min delivery across NCR & Bengaluru.',
    badge: 'New',
    initials: 'B',
    accent: 'from-amber-400 via-orange-400 to-red-400',
  },
  {
    name: 'Amazon Launchpad',
    type: 'Marketplace',
    tagline: 'Pan-India shipping with Prime support.',
    image: amazon,
    accent: 'from-yellow-300 via-amber-400 to-orange-400',
  },
  {
    name: 'Flipkart Assured',
    type: 'Marketplace',
    tagline: 'COD + Easy returns in 10,000+ pin codes.',
    initials: 'F',
    accent: 'from-sky-400 via-blue-500 to-indigo-500',
  },
  {
    name: 'Apple App Store',
    type: 'App store',
    tagline: 'Configure and manage tags on iOS.',
    image: apple,
    accent: 'from-slate-200 via-gray-300 to-white',
  },
  {
    name: 'Google Play',
    type: 'App store',
    tagline: 'Android app for instant QR updates.',
    image: googleplay,
    accent: 'from-emerald-300 via-green-400 to-teal-400',
  },
];

const AvailableOnPage = () => {
  return (
    <section className="relative mt-20 w-full overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-[#050B17] via-[#0F1B34] to-[#0B1120]" />
      <div className="absolute top-[-80px] left-1/4 h-[320px] w-[320px] rounded-full bg-blue-500/20 blur-[200px]" />
      <div className="absolute bottom-[-120px] right-10 h-[420px] w-[420px] rounded-full bg-indigo-500/20 blur-[250px]" />
      <div className="relative container-custom py-16">
        <div className="flex flex-col gap-8 text-center sm:text-left sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1 text-xs font-semibold uppercase tracking-[0.35em] text-white/70">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              Available where you shop
            </p>
            <h2 className="mt-5 text-3xl sm:text-4xl font-semibold text-white leading-tight">
              We are live on Blinkit, Amazon, Flipkart and the app stores you already use.
            </h2>
            <p className="mt-4 text-base sm:text-lg text-white/70 max-w-2xl">
              Pick what works best for you—from 15 minute deliveries to Prime shipping or direct app
              installs. Vahan QR meets you on every shelf.
            </p>
          </div>
          <div className="flex flex-col gap-3 text-white/70 text-sm">
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-400" /> 4 marketplaces
            </div>
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-sky-400" /> 2 companion apps
            </div>
            <div className="inline-flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-400" /> Nationwide delivery coverage
            </div>
          </div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {platforms.map((platform) => (
            <div
              key={platform.name}
              className="relative rounded-[28px] border border-white/10 bg-white/5 p-6 text-white shadow-[0_25px_60px_rgba(0,0,0,0.25)] backdrop-blur-xl transition hover:-translate-y-1 hover:border-white/20"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${platform.accent}`}
                  >
                    {platform.image ? (
                      <img
                        loading="lazy"
                        src={platform.image}
                        alt={platform.name}
                        className="max-h-12 max-w-[90%] object-contain"
                      />
                    ) : (
                      <span className="text-2xl font-semibold text-[#0B1120]">
                        {platform.initials}
                      </span>
                    )}
                  </div>
                  <div>
                    <p className="text-lg font-semibold text-white">{platform.name}</p>
                    <p className="text-sm uppercase tracking-wide text-white/60">{platform.type}</p>
                  </div>
                </div>
                {platform.badge && (
                  <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-semibold uppercase text-white/80">
                    {platform.badge}
                  </span>
                )}
              </div>
              <p className="mt-4 text-sm text-white/75 leading-relaxed">{platform.tagline}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AvailableOnPage;
