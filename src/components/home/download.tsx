import googleplay from '@/assets/images/availableOn/gooleplay.png';
import apple from '@/assets/images/availableOn/apple.png';
const DownloadPage = () => {
  const availableOn = [googleplay, apple];

  return (
    <div className=" bg-[#1E6EE7] text-white ">
      <div className="container-custom ">
        <div className="flex min-[882px]:flex-row flex-wrap md:gap-12  flex-col items-center justify-between  py-12 px-4">
          {/* Left Content */}
          <div className="flex-1 max-w-xl">
            <h2 className="md:text-5xl  text-3xl font-bold tracking-wide leading-snug text-white mb-4  ">
              Download the app NOW!
            </h2>
            <p className="md:text-2xl text-lg tracking-wide leading-snug text-white mb-8 md:mb-12">
              Get the free Mera Vaahan app on your phone
            </p>
            <div className="flex justify-start gap-8 ">
              {availableOn.map((platform, i) => (
                <img
                  loading="lazy"
                  key={i}
                  className=" md:h-[52px] h-[32px]  hover:opacity-80 transition-opacity cursor-pointer"
                  src={platform}
                  alt={`Download on ${i === 0 ? 'App Store' : 'Google Play'}`}
                />
              ))}
            </div>
          </div>

          {/* Right Phone Mockup */}
          <div className="flex-1 flex justify-end items-center">
            <div className="relative top-12">
              <img
                loading="lazy"
                src="/images/phone.svg"
                alt="Phone Mockup"
                className="min-[1169px]:w-[370px] max-[1169px]:w-[250px]  max-[520px]:w-[125px] h-auto object-contain"
              />
              {/* Overlay QR Logo */}
              <div className="absolute max-[520px]:w-32 max-[520px]:h-32 min-[1169px]:w-96 min-[1169px]:h-96  max-[1169px]:w-64  max-[1169px]:h-64  top-[85%] md:left-[-28%]  -left-6 transform -translate-x-1/2 -translate-y-1/2">
                <img src="/images/logo-qr.avif" alt="QR Logo" className="  object-contain " />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DownloadPage;
