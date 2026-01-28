type GrayHeroProps = {
  text: string;
  title: string | null;
};
const GrayHero: React.FC<GrayHeroProps> = ({ text, title }) => {
  return (
    <div className="w-full h-[560px] bg-[#333333]">
      <div className="container-custom h-full flex flex-col  justify-center  ">
        {title && (
          <h1 className="text-center sm:text-4xl text-2xl md:text-6xl font-semibold  mb-10 text-white">
            {title}
          </h1>
        )}
        <p className="font-[DM Sans] font-semibold mx-auto sm:text-lg text-base md:text-[36px] md:max-w-[934px] text-center text-white">
          {text}
        </p>
      </div>
    </div>
  );
};

export default GrayHero;
