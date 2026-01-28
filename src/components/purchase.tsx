import { useState } from 'react';

function PurchasePage() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const steps = [
    {
      id: 1,
      image: '/images/start.png',
      title: 'Start',
      description: (
        <>
          Buy your personalized Smart
          <br /> Vehicle QR Tag.
        </>
      ),
    },
    {
      id: 2,
      image: '/images/sync.png',
      title: 'Sync',
      description: (
        <>
          Download the app and set up your
          <br /> emergency profile.
        </>
      ),
    },
    {
      id: 3,
      image: '/images/secure.png',
      title: 'Secure',
      description: (
        <>
          Your vehicle is now safety-ready
          <br /> in any situation.
        </>
      ),
    },
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % steps.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + steps.length) % steps.length);
  };

  return (
    <div className="min-h-[850px] text-black mt-14 sm:mt-20">
      <div className="container-custom">
        <div className="py-12 px-4">
          {/* Top Content */}
          <div className="grid lg:grid-cols-2 gap-8 items-start mb-16">
            <div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-semibold leading-tight">
                Durable and One time <br className="hidden sm:block" /> purchase Parking Tag.
              </h1>
            </div>
            {/* Right: Supporting Text */}
            <div className="flex items-start justify-center sm:ml-26">
              <p className="text-gray-400 text-lg max-w-md mt-2">
                A smooth and transparent process for all
                <br />
                your vehicle needs.
              </p>
            </div>
          </div>

          {/* Bottom Content - Desktop Grid */}
          <div className="hidden md:grid md:grid-cols-3 gap-6 lg:gap-10 text-center text-gray-800 pt-14">
            {steps.map((step) => (
              <div key={step.id} className="space-y-8 lg:space-y-8">
                <div className="w-full h-48 lg:h-60 rounded-xl flex items-center justify-center">
                  <img
                    src={step.image}
                    alt={step.title}
                    className="h-[220px] lg:h-[240px] object-contain"
                  />
                </div>
                <h3 className="text-xl lg:text-[26px] font-medium mb-2 text-[#3B3B3B]">
                  {step.title}
                </h3>
                <p className="text-[#4C4C4C] font-medium text-sm lg:text-base">
                  {step.description}
                </p>
              </div>
            ))}
          </div>

          {/* Bottom Content - Mobile Slider */}
          <div className="md:hidden pt-14">
            <div className="relative overflow-hidden">
              <div
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {steps.map((step) => (
                  <div key={step.id} className="w-full flex-shrink-0 text-center space-y-8">
                    <div className="w-full h-70 rounded-xl flex items-center justify-center">
                      <img src={step.image} alt={step.title} className="h-[280px] object-contain" />
                    </div>
                    <h3 className="text-2xl font-medium mb-2 text-[#3B3B3B]">{step.title}</h3>
                    <p className="text-[#4C4C4C] font-medium px-4">{step.description}</p>
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              >
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/80 hover:bg-white rounded-full p-2 shadow-lg transition-all"
              >
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-8 space-x-2">
              {steps.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentSlide === index ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* CTA Button */}
          <div className="flex justify-center mt-16 lg:mt-20 pb-10">
            <button className="bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 lg:py-2 lg:px-8 rounded-full flex items-center gap-3 lg:gap-4 text-sm lg:text-base transition-colors">
              Buy now on
              <img src="/images/amazon.svg" alt="Amazon" className="h-6 lg:h-8" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PurchasePage;
