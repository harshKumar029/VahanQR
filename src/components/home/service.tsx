import { useState } from 'react';
import SectionSkeleton from '../common/section-skeliton';
import LazySection from '../common/lazy-section';
function ServicePage() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [secTwoFeature, setsecTwoFeature] = useState(0);

  const features = [
    {
      id: 0,
      title: 'Private Contact',
      description: 'Your contact details are not shared when someone contacts you.',
      color: 'text-[#0066FF]',
    },
    {
      id: 1,
      title: 'WhatsApp Update',
      description: 'Receive Updates on your WhatsApp, SMS and Also Masked Calls.',
      color: 'text-white',
    },
    {
      id: 2,
      title: 'Upload files',
      description: 'Add your vehicle documents, access with OTP.',
      color: 'text-white',
    },
    {
      id: 3,
      title: 'Emergency Call',
      description: 'Add your emergency contact details in the tag',
      color: 'text-white',
    },
  ];
  const secTwoFeaturesArray = [
    {
      id: 1,
      title: 'Upload files',
      description: 'Add your vehicle documents, access with OTP.',
    },
    {
      id: 2,
      title: 'Vehicle in and out log',
      description: 'Societies and corporate can manage vehicle entry logs using the same Tag.',
    },
    {
      id: 3,
      title: 'One time buy',
      description: 'Buy the tag once, and access all free services always.',
    },
  ];
  const FeaturesTags = [
    'One time purchase ',
    'Privacy of phone',
    'COD Available',
    'Bestseller on amazon',
  ];
  const marqueeTags = [...FeaturesTags, ...FeaturesTags];
  return (
    <div className="min-h-[850px] relative bg-white text-white">
      <div className=" container-custom sm:pt-8">
        <div className="py-12 px-4 pt-20">
          <div className="text-center mx-auto space-y-4 md:space-y-5 md:w-[720px] sm:w-[480px]">
            <p className="md:text-[32px] text-[#004BFF] font-[DM Sans] font-semibold text-xl sm:text-2xl">
              Parking stress, blocked driveways, and the scramble for contact numbers end here.
            </p>
            <p className="text-[#4C4C4C] text-sm sm:text-base font-[500] leading-relaxed">
              MeraVaahan&apos;s Vehicle QR Tag turns every parked car into a polite conversation
              starter. A quick scan connects people to you through masked calls, SMS, or WhatsApp—no
              exposed phone numbers, no awkward neighbour hunts.
            </p>
            <p className="text-[#4C4C4C] text-sm sm:text-base font-[500] leading-relaxed">
              Explore the built-in protections that keep you informed and your vehicle worry-free.
            </p>
          </div>

          {/* Mobile Image - Only visible on mobile, positioned below supporting text */}
          <div className="lg:hidden flex mb-14  items-center justify-center mt-14">
            <img
              src="/images/service/service.avif"
              width={300}
              height={300}
              decoding="async"
              loading="eager"
              fetchPriority="high"
              alt="service illustration"
              className="object-cover sm:h-[350px] sm:w-[350px] rounded-[24px] sm:rounded-[30px]"
            />
          </div>

          {/* Bottom Content */}
          <div className="md:mt-24  pb-6 sm:mt-20 grid lg:grid-cols-2 gap-8 lg:gap-20 items-start">
            {/* Left: Features */}
            <div className="hidden lg:flex items-center justify-center">
              <div className="flex items-center justify-center">
                <img
                  decoding="async"
                  fetchPriority="high"
                  loading="eager"
                  src="/images/service/service.avif"
                  alt="service illustration"
                  className="object-cover h-[500px] w-[500px] rounded-[36px]"
                />
              </div>
            </div>
            {/* Right: Image - Only visible on desktop */}
            <div className="space-y-5">
              {features.map((feature, index) => {
                const isActive = activeFeature === feature.id;
                const defaultBadgeText =
                  feature.color === 'text-white' ? 'text-[#004BFF]' : feature.color;

                return (
                  <button
                    key={feature.id}
                    type="button"
                    onClick={() => setActiveFeature(feature.id)}
                    aria-pressed={isActive}
                    className="group w-full text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-[32px]"
                  >
                    <div
                      className={`flex items-center gap-5 rounded-[32px] border px-5 py-5 lg:px-6 lg:py-6 transition-all duration-300 ${
                        isActive
                          ? 'border-[#004BFF] bg-gradient-to-r from-[#E7F0FF] via-white to-white shadow-[0_25px_70px_rgba(0,75,255,0.15)]'
                          : 'border-[#E5E7EB] bg-white hover:border-[#004BFF]/40 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]'
                      }`}
                    >
                      <div
                        className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-base font-semibold transition-all duration-300 ${
                          isActive
                            ? 'bg-[#004BFF] text-white shadow-[0_12px_30px_rgba(0,75,255,0.35)]'
                            : `bg-[#EEF2FF] ${defaultBadgeText}`
                        }`}
                      >
                        0{index + 1}
                      </div>
                      <div className="flex-1">
                        <h3
                          className={`text-xl lg:text-2xl font-semibold mb-1 transition-colors ${
                            isActive ? 'text-[#0D1B4C]' : 'text-[#1F2933]'
                          }`}
                        >
                          {feature.title}
                        </h3>
                        <p className="text-sm lg:text-base text-[#4C4C4C] leading-relaxed">
                          {feature.description}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Section Two "durable one time parking Tag" */}
          </div>
          <div className="md:mt-28  pb-6 sm:mt-20 grid lg:grid-cols-2 gap-8 lg:gap-20 items-start">
            {/* Left: Features */}
            <div className="lg:hidden flex mb-10 items-center justify-center mt-14">
              <img
                decoding="async"
                loading="lazy"
                src="/images/service/service-2.avif"
                alt="service illustration"
                className="object-cover h-[300px] w-[300px] sm:h-[350px] sm:w-[350px] rounded-[24px] sm:rounded-[30px]"
              />
            </div>

            <div className="space-y-6 lg:space-y-8 mt-8 w-full">
              <div className="space-y-3">
                <p className="text-[#3B3B3B] md:text-[32px] sm:text-2xl text-xl font-[IBM Plex Sans] font-semibold leading-tight">
                  Durable and one-time purchase Parking Tag.
                </p>
                <p className="text-[#4C4C4C] text-sm sm:text-base font-[500] leading-relaxed max-w-xl">
                  Built for scorching summers and monsoons alike, your MeraVaahan tag sticks once,
                  stays forever, and unlocks every digital safety feature without any recharges.
                </p>
              </div>

              <div className="grid gap-4 md:gap-6 md:grid-cols-2">
                {secTwoFeaturesArray.map((feature, index) => {
                  const isActive = secTwoFeature === feature.id;
                  return (
                    <button
                      key={feature.id}
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => setsecTwoFeature(feature.id)}
                      className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#004BFF] focus-visible:ring-offset-2 focus-visible:ring-offset-white rounded-[30px]"
                    >
                      <div
                        className={`h-full rounded-[30px] border px-5 py-6 transition-all duration-300 flex flex-col gap-3 ${
                          isActive
                            ? 'border-[#0F62FE] bg-gradient-to-br from-[#E6EEFF] via-white to-white shadow-[0_25px_70px_rgba(15,66,255,0.18)]'
                            : 'border-[#E5E7EB] bg-white hover:border-[#0F62FE]/40 hover:shadow-[0_20px_50px_rgba(15,23,42,0.08)]'
                        }`}
                      >
                        <span
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-2xl text-sm font-semibold tracking-wide transition-colors ${
                            isActive ? 'bg-[#0F62FE] text-white' : 'bg-[#EEF2FF] text-[#0F62FE]'
                          }`}
                        >
                          {index + 1}
                        </span>
                        <div>
                          <h3
                            className={`text-xl font-semibold transition-colors ${
                              isActive ? 'text-[#0D1B4C]' : 'text-[#1F2933]'
                            }`}
                          >
                            {feature.title}
                          </h3>
                          <p className="text-sm lg:text-base text-[#4C4C4C] leading-relaxed">
                            {feature.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-[32px] border border-[#F0F2F5] bg-[#F9FBFF] px-6 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-[#6B7280]">Available on</p>
                  <p className="text-lg font-semibold text-[#0D1B4C] mt-1">
                    Amazon + VahanQR Storefront
                  </p>
                  <p className="text-sm text-[#4C4C4C]">
                    Ships nationwide with COD, warranty replacement, and concierge onboarding.
                  </p>
                </div>
                <LazySection fallback={<SectionSkeleton height="300px" />}>
                  <img
                    decoding="async"
                    loading="lazy"
                    className="h-[48px] w-[152px]"
                    src="/images/availableOn/amazon.svg"
                    alt="Available on Amazon"
                  />
                </LazySection>
              </div>
            </div>
            {/* Right: Image - Only visible on desktop */}
            <div className="hidden lg:flex items-center justify-center mt-8">
              <div className="flex items-center justify-center">
                <LazySection fallback={<SectionSkeleton height="300px" />}>
                  <img
                    decoding="async"
                    loading="lazy"
                    src="/images/service/service-2.avif"
                    alt="service illustration"
                    className="object-cover h-[500px] w-[500px] rounded-[36px]"
                  />
                </LazySection>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom Banner */}
      <div className="bg-[#1E6EE7] left-0 right-0 rotate-2 flex justify-center w-screen overflow-hidden mt- relative">
        <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-[#1E6EE7] via-[#1E6EE7] to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-[#1E6EE7] via-[#1E6EE7] to-transparent pointer-events-none" />
        <div className="container-custom h-[110px] px-5 py-4 flex items-center justify-center">
          <div className="marquee-wrapper w-full">
            <div className="marquee-track text-white text-3xl sm:text-4xl font-[IBM Plex Sans]">
              {marqueeTags.map((tag, index) => (
                <span
                  key={`feature-tag-${index}`}
                  className="flex items-center gap-3 ml-[64px] text-nowrap uppercase tracking-wide"
                >
                  <img
                    decoding="async"
                    loading="lazy"
                    src="/images/service/star.svg"
                    alt="star icon"
                    className="h-8 w-8 sm:h-10 sm:w-10"
                  />
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServicePage;
