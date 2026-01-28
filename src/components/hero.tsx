import { useState, useEffect } from 'react';
import HeroImage1 from '/images/hero/car.png';
import HeroImage2 from '/images/hero/auto.png';
import HeroImage3 from '/images/hero/bike.png';

const Hero = () => {
  const [currentImage, setCurrentImage] = useState(0);

  const images = [HeroImage1, HeroImage2, HeroImage3];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 2000); // Change image every 2 second

    return () => clearInterval(interval);
  }, [images.length]);

  return (
    <div className="bg-white">
      <div className="container-custom">
        <div className="flex flex-col lg:flex-row items-center justify-between py-8 lg:py-16 px-4 min-h-[500px]">
          {/* Right Image Carousel */}
          <div className="w-full lg:flex-1 flex justify-center items-center pt-4 lg:pt-10 mb-8 lg:mb-0 lg:order-last">
            <div className="relative overflow-hidden w-full h-[350px] lg:h-[400px]">
              {images.map((image, index) => (
                <img
                  key={index}
                  src={image}
                  alt={`Hero Image ${index + 1}`}
                  className={`absolute top-0 left-0 w-full h-full object-contain transition-opacity duration-1000 ease-in-out ${
                    index === currentImage ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Left Content */}
          <div className="flex-1 max-w-xl order-last lg:order-first">
            <h1 className="text-[#004BFF] text-[24px] sm:text-[28px] lg:text-[32px] leading-tight font-semibold mb-4 lg:mb-6">
              Tired of parking stress, blocked driveways, and endless searching for contact numbers?
            </h1>
            <p className="text-sm sm:text-base font-[500] text-[#4C4C4C] mb-6 lg:mb-10 max-w-[540px]">
              Imagine a world where your car can instantly communicate, connecting you to others and
              bringing you peace of mind. With MeraVaahan, India's first Vehicle QR Tag, that world
              is now a reality
            </p>
            <div className="pt-10">
              <button className="bg-[#004BFF] text-white px-6 lg:px-8 py-2 rounded-full text-base lg:text-lg font-medium hover:bg-blue-700 transition-colors shadow-lg w-full sm:w-auto">
                Get Your QR Tag Now
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
