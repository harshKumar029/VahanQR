import googleplay from '/images/availableOn/gooleplay.png';
import apple from '/images/availableOn/apple.png';
import HeroImage from '/images/about-hero.webp';
import EmpathyImage from '/images/empathy.png';
import InnovationImage from '/images/empathy.png';
import ResponsibilityImage from '/images/response.png';
import PhoneMockup from '/images/phone.svg';
import QRLogo from '/images/logo-qr.avif';

const availableOn = [googleplay, apple];
const values = [
  {
    title: 'Empathy',
    description: 'Designing for safety, privacy, and ease of use so anyone can help.',
    image: EmpathyImage,
  },
  {
    title: 'Innovation',
    description: 'Using connected tools to make a real-world impact on Indian roads.',
    image: InnovationImage,
  },
  {
    title: 'Responsibility',
    description: 'Keeping vehicle owners prepared and accountable wherever they park.',
    image: ResponsibilityImage,
  },
];

const About = () => {
  return (
    <>
      <section className="bg-white pt-36 mx-auto max-w-6xl">
        <div className="container-custom grid lg:grid-cols-[1.1fr_0.9fr] gap-10 items-center">
          <div className="space-y-6 text-[#0F172A]">
            <p className="text-sm uppercase tracking-[0.4em] text-[#6B7280]">Our mission</p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#004BFF] leading-tight">
              Empowering road safety,
              <br className="hidden sm:block" /> one scan at a time.
            </h1>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              We build privacy-first QR tags that act as silent helpers when your vehicle causes a
              hold-up, blocks an exit, or is in distress. A quick scan gives bystanders a respectful
              way to reach you while keeping your phone number hidden.
            </p>
            <p className="text-base sm:text-lg text-[#4B5563] leading-relaxed">
              Our team blends automotive design, telecom privacy, and logistics know-how to create a
              safety layer that scales from solo riders to enterprise fleets. The goal is simple:
              make every parked vehicle more considerate, responsive, and secure.
            </p>
            <div className="flex flex-wrap gap-4 pt-2">
              <div className="rounded-3xl border border-[#E5E7EB] bg-white px-5 py-4 text-center">
                <p className="text-2xl font-semibold text-[#0F172A]">50K+</p>
                <p className="text-xs uppercase tracking-wide text-[#6B7280]">Tags activated</p>
              </div>
              <div className="rounded-3xl border border-[#E5E7EB] bg-white px-5 py-4 text-center">
                <p className="text-2xl font-semibold text-[#0F172A]">98%</p>
                <p className="text-xs uppercase tracking-wide text-[#6B7280]">Alerts resolved</p>
              </div>
              <div className="rounded-3xl border border-[#E5E7EB] bg-white px-5 py-4 text-center">
                <p className="text-2xl font-semibold text-[#0F172A]">120+</p>
                <p className="text-xs uppercase tracking-wide text-[#6B7280]">
                  Communities onboarded
                </p>
              </div>
            </div>
          </div>
          <div className="relative flex justify-center">
            <img
              src={HeroImage}
              alt="About MeraVaahan"
              className="rounded-[36px] shadow-[0_30px_80px_rgba(15,23,42,0.15)]"
            />
            <div className="absolute -bottom-6 -left-6 rounded-3xl bg-white px-5 py-4 shadow-lg border border-white/70">
              <p className="text-xs uppercase tracking-[0.4em] text-[#6B7280]">Trusted by</p>
              <p className="text-lg font-semibold text-[#0F172A]">Law enforcement & RWAs</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#111827] text-white mt-20">
        <div className="container-custom py-20 px-4">
          <div className="text-center max-w-3xl mx-auto">
            <p className="text-sm uppercase tracking-[0.4em] text-white/60">Values</p>
            <h2 className="mt-4 text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
              What we stand for
            </h2>
            <p className="mt-6 text-base sm:text-lg text-white/70 leading-relaxed">
              These principles guide how we design, ship, and support every tag and every alert.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 mt-16">
            {values.map((value) => (
              <div
                key={value.title}
                className="rounded-[36px] border border-white/10 bg-white/5 backdrop-blur-lg p-8 text-center shadow-[0_30px_80px_rgba(3,7,18,0.45)] space-y-5"
              >
                <div className="flex justify-center">
                  <div className="h-36 w-36 rounded-full bg-white/10 flex items-center justify-center">
                    <img src={value.image} alt={value.title} className="h-24 object-contain" />
                  </div>
                </div>
                <h3 className="text-2xl font-semibold text-white">{value.title}</h3>
                <p className="text-white/80 text-base leading-relaxed">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-white">
        <div className="container-custom py-16 px-4">
          <div className="rounded-[48px] border border-[#E5E7EB] bg-gradient-to-br from-white via-[#F5F7FF] to-white shadow-[0_40px_120px_rgba(15,23,42,0.12)] p-8 sm:p-14">
            <p className="text-lg sm:text-2xl text-[#0F172A] text-center leading-relaxed">
              We are here to change how road safety works—{' '}
              <span className="text-[#004BFF] font-semibold">not with bulky machines</span> or{' '}
              <span className="text-[#004BFF] font-semibold">high-tech dashboards</span>, but with a
              small tag and a big idea: every vehicle should be reachable, respectful, and ready to
              help.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#1E6EE7] text-white">
        <div className="container-custom py-16 px-4 flex flex-col lg:flex-row gap-12 items-center justify-between">
          <div className="flex-1 space-y-5">
            <p className="text-sm uppercase tracking-[0.4em] text-white/70">Get the app</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight">
              Download the app now
            </h2>
            <p className="text-base sm:text-lg text-white/80 leading-relaxed">
              Manage your tags, update emergency info, and respond to alerts from anywhere.
            </p>
            <div className="flex flex-wrap gap-5 pt-4">
              {availableOn.map((platform, idx) => (
                <img
                  key={platform}
                  src={platform}
                  alt={idx === 0 ? 'Download on Google Play' : 'Download on Apple App Store'}
                  className="h-12 sm:h-14 object-contain hover:opacity-80 transition-opacity cursor-pointer"
                />
              ))}
            </div>
          </div>
          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src={PhoneMockup}
                alt="Phone mockup with MeraVaahan app"
                className="w-64 sm:w-80 lg:w-[360px]"
              />
              <div className="absolute -bottom-6 -left-6 bg-white/90 rounded-3xl shadow-xl px-4 py-3 flex items-center gap-3">
                <img src={QRLogo} alt="QR logo" className="w-16 h-16 object-contain" />
                <div>
                  <p className="text-xs uppercase tracking-[0.3em] text-[#6B7280]">
                    Scan & connect
                  </p>
                  <p className="text-base font-semibold text-[#0F172A]">3M adhesive + NFC</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default About;
