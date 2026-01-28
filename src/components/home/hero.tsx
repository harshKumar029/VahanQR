const Hero = () => {
  return (
    <div className="mt-[67px] md:mt-0">
      <picture>
        <source srcSet="/images/hero.avif" type="image/avif" />
        <img
          src="/images/hero.jpg"
          alt="Hero section"
          width="1440"
          height="720"
          loading="eager"
          fetchPriority="high"
          decoding="async"
          className="w-full h-auto"
        />
      </picture>
    </div>
  );
};

export default Hero;
