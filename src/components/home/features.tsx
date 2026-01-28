import StartImage from '/images/service/star.svg';
import availableOnAmazonImage from '/images/availableOn/amazon.svg';
import PhoneIcon from '/images/features/phone-icon.svg';
import whatsappIcon from '/images/features/whatsapp-icon.svg';
import pdfIcon from '/images/features/pdf-icon.svg';
import videoIcon from '/images/features/video-icon.svg';
import callBackIcon from '/images/features/callback-icon.svg';
import locationIcon from '/images/features/location-icon.svg';
import msgIcon from '/images/features/msg-icon.svg';
import liveSupportIcon from '/images/features/liveSupport-icon.svg';

const features = [
  {
    name: 'Masked Audio Calls',
    description: 'Route urgent alerts without exposing numbers.',
    icon: PhoneIcon,
  },
  {
    name: 'WhatsApp Notifications',
    description: 'Get rich alerts with location + caller context.',
    icon: whatsappIcon,
  },
  {
    name: 'PDF etag (Offline also)',
    description: 'Print-ready badge for societies without phone signal.',
    icon: pdfIcon,
  },
  {
    name: 'Masked Video Calls',
    description: 'Hop on secure video if the situation escalates.',
    icon: videoIcon,
  },
  {
    name: 'Call Back Caller',
    description: 'Tap once to signal the Good Samaritan you are on the way.',
    icon: callBackIcon,
  },
  {
    name: 'Check Location',
    description: 'Pinpoint the vehicle and share only what matters.',
    icon: locationIcon,
  },
  {
    name: 'Offline SMS Available',
    description: 'Fail-safe SMS flows when data drops off.',
    icon: msgIcon,
  },
  {
    name: 'Live support Always',
    description: 'Concierge team dials in when you are unavailable.',
    icon: liveSupportIcon,
  },
];

const heroStats = [
  { value: '98%', label: 'Alerts resolved on first call' },
  { value: '24/7', label: 'Concierge availability' },
  { value: '120+', label: 'Communities onboarded' },
];

const bannerPhrase = 'Making Every Journey Digital';
const bannerItems = Array.from({ length: 5 }, () => bannerPhrase);
const marqueeItems = [...bannerItems, ...bannerItems];

const FeaturesPage = () => {
  return (
    <section className="relative w-full h-max pt-8 md:pt-14 pb-[140px]">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-50 via-white to-white" />
      <div className="absolute top-10 right-1/3 h-[320px] w-[320px] rounded-full bg-blue-200/40 blur-[160px]" />
      <div className="absolute -bottom-20 left-1/4 h-[380px] w-[380px] rounded-full bg-emerald-200/40 blur-[220px]" />
      <div className="relative container-custom pt-8 mb-10">
        <div className="rounded-[36px] border border-white/70 bg-white/80 backdrop-blur-xl shadow-[0_30px_90px_rgba(15,23,42,0.08)] px-6 py-10 sm:px-12">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr] items-center">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-blue-700">
                <span className="h-2 w-2 rounded-full bg-blue-500" />
                Service suite
              </p>
              <h1 className="mt-6 text-3xl sm:text-4xl lg:text-[46px] font-semibold leading-tight text-[#131627]">
                The service we offer is crafted for every kind of vehicle emergency.
              </h1>
              <p className="mt-4 text-lg text-[#4B5563] max-w-2xl">
                Whether you park in gated communities, public lots or across fleet hubs, Vahan QR
                keeps the journey digital with instant, privacy-first communication flows.
              </p>
              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
                {heroStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-2xl border border-slate-100 bg-white/90 px-4 py-5 text-center"
                  >
                    <p className="text-2xl font-semibold text-[#0F172A]">{stat.value}</p>
                    <p className="text-xs uppercase tracking-wide text-[#6B7280] mt-1">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="rounded-[28px] bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-500 text-white p-8 shadow-[0_35px_90px_rgba(37,99,235,0.35)]">
                <p className="text-sm uppercase tracking-[0.5em] text-white/70">How it helps</p>
                <p className="mt-4 text-2xl font-semibold">One QR. Multiple privacy shields.</p>
                <ul className="mt-6 space-y-3 text-sm text-white/90">
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300" /> Masked calls,
                    video and WhatsApp alerts
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300" /> Offline-ready PDF
                    tags with QR + hotline
                  </li>
                  <li className="flex items-start gap-3">
                    <span className="mt-1 h-2 w-2 rounded-full bg-emerald-300" /> Concierge who
                    calls back when you cannot
                  </li>
                </ul>
                <div className="mt-8 flex flex-wrap gap-3 text-xs font-semibold">
                  <span className="rounded-full bg-white/20 px-4 py-2">Fleet</span>
                  <span className="rounded-full bg-white/20 px-4 py-2">Societies</span>
                  <span className="rounded-full bg-white/20 px-4 py-2">Solo riders</span>
                </div>
              </div>
              <div className="absolute -bottom-8 right-6 rounded-2xl border border-white/30 bg-white/80 px-4 py-3 text-sm shadow-lg">
                <p className="text-xs text-[#6B7280]">Response guarantee</p>
                <p className="text-lg font-semibold text-[#111827]">Under 60 seconds</p>
              </div>
            </div>
          </div>

          <div className="mt-16">
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {features.map((feature) => (
                <div
                  key={feature.name}
                  className="group rounded-[26px] border border-slate-100 bg-white/90 p-6 shadow-[0_20px_60px_rgba(15,23,42,0.08)] transition hover:-translate-y-1 hover:shadow-[0_25px_70px_rgba(15,23,42,0.12)]"
                >
                  <div className="flex h-16 w-16 items-center justify-center rounded-[20px] bg-slate-100 transition">
                    <img src={feature.icon} loading="lazy" className="h-9 w-9" />
                  </div>
                  <p className="mt-4 text-xl font-semibold text-[#111827]">{feature.name}</p>
                  <p className="mt-2 text-sm text-[#6B7280]">{feature.description}</p>
                </div>
              ))}
              <img
                className="ml-14 h-[48px] w-[152px] md:mt-4 mt-12"
                src={availableOnAmazonImage}
              />
            </div>
          </div>
        </div>
        {/* Features Section */}
        <section className=" relative md:pb-10 md:mt-14 h-max w-full">
          <div className="pt-8">
            <p className="md:text-[32px] text-[#004BFF]  font-[DM Sans] font-semibold md:w-[680px] text-xl  sm:w-[460px] sm:text-2xl text-center mx-auto ">
              The service we offer is specifically designed to meet your{' '}
              <span className="text-[#31D338]">needs</span>
            </p>
            <div className="flex flex-row gap-5 max-[980px]:flex-col justify-around mt-10 md:mt-20 ">
              <div className="space-y-4">
                <h1 className="md:text-[36px] text-xl  text-[#3B3B3B] font-semibold font-[Maven Pro]  ml-6 sm:ml-5">
                  Seamless Digital
                  <br className="hidden sm:block" /> Experience with Great
                  <br className="hidden sm:block" /> Features
                </h1>
                <p className="md:text-lg text-sm text-[#2A2A2A] lg:mt-8 font-[DM Sans] ml-6 sm:ml-5">
                  A smooth and transparent process for <br /> all your vehicle needs.
                </p>
              </div>
              <div className="flex w-fullz  flex-col items-center mt-2 md:mt-0">
                <div className="grid sm:grid-cols-4 grid-cols-2 md:gap-12 gap-6">
                  {features.map((feature) => (
                    <div
                      key={feature.name}
                      className="flex flex-col gap-2 w-full items-center  overflow-hidden "
                    >
                      <div className="bg-[#F3F3F3] sm:w-[95px] sm:h-[93px] w-[90px] h-[90px] flex items-center justify-center rounded-[23.56px] ">
                        <img src={feature.icon} />
                      </div>
                      <p className="sm:text-xl text-lg font-[DM Sans] w-[132px]   text-center text-[#A4A4A4] ">
                        {feature.name}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      {/* Bottom Banner */}
      <div className="bg-[#1E6EE7] bottom-0 absolute rotate-2 flex justify-center w-screen overflow-hidden mt-32">
        <div className="container-custom relative h-[110px] px-5 py-4 flex items-center justify-center">
          <div className="marquee-wrapper w-full">
            <div className="marquee-track  text-white text-2xl sm:text-4xl font-[IBM Plex Sans]">
              {[...marqueeItems, ...marqueeItems].map((text, idx) => (
                <span
                  key={`banner-${idx}`}
                  aria-hidden={idx >= bannerItems.length}
                  className="flex flex-row items-center gap-3 ml-[48px] text-nowrap"
                >
                  <img src={StartImage} alt="star" className="h-8 w-8 sm:h-10 sm:w-10" />
                  {text}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FeaturesPage;
