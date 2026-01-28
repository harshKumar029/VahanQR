import bikeparkingImage from '../../assets/images/desktop/bikeParking.avif';
import star from '../../assets/images/desktop/star.svg';
import cartImage from '../../assets/images/desktop/cart.svg';

const ProductCard = () => {
  const rating = 5;

  return (
    <div className="px-5 max-w-6xl mx-auto flex flex-col md:flex-row mt-14 gap-10 mb-10">
      {/* Image */}
      <div className="w-full md:w-1/2 flex justify-center">
        <img src={bikeparkingImage} loading="lazy" className="w-full max-w-md object-contain" />
      </div>

      {/* Content */}
      <div className="flex flex-col md:w-1/2 gap-5">
        <p className="text-[#222222] text-lg md:text-xl font-medium font-inter leading-snug">
          NGF132 Car and Bike Parking Tag, Contact Vehicle <br />
          Owner without sharing contact details.
        </p>

        <p className="text-[28px] md:text-[32px] text-[#004BFF] font-medium font-inter">₹400</p>

        <div className="flex gap-2">
          {Array.from({ length: rating }).map((_, i) => (
            <img key={i} src={star} className="w-5 h-5" />
          ))}
        </div>

        <p className="text-[#000000] text-base md:text-xl font-dm leading-relaxed">
          We park our vehicles every day in public places, <br />
          BUT have we ever thought if the parked vehicle is <br />
          creating any issues, and if it does how come <br />
          someone can reach us? Many of us leave our <br />
          contact number, which is not a solution.
        </p>

        <button className="flex gap-2 justify-center h-[52px] items-center rounded-[11px] bg-[#1E6EE7] w-full md:w-[399px]">
          <img src={cartImage} />
          <p className="font-poppins text-white font-medium text-lg md:text-xl">Add to cart</p>
        </button>

        <p className="text-[#43A047] text-sm md:text-base font-dm cursor-pointer hover:underline">
          Know more
        </p>
      </div>
    </div>
  );
};

export default ProductCard;
