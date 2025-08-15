import React from "react";

interface OfferCardProps {
  image: string;
  title: string;
  price: string | number;
  people: number;
}

const OfferCard: React.FC<OfferCardProps> = ({ image, title, price, people }) => {
  return (
    <div className="rounded-xl overflow-hidden shadow-md w-[250px]">
      <img
        src={image}
        alt={title}
        className="w-full h-[250px] object-cover"
      />

      <div className="p-3 bg-white">
        <h4 className="flex items-center gap-1 text-base font-medium text-gray-800">
          <i className="fa-solid fa-location-dot text-[#fd993a]"></i> {title}
        </h4>

        <div className="flex justify-between items-center mt-2">
          <p className="text-sm flex items-center text-gray-600">
            <i className="fa-solid fa-users text-[#fd933a] mr-1"></i> {people}
          </p>
          <p className="text-[16px] font-semibold text-gray-700">
            <i className="fa-solid fa-tag text-[#fd933a] mr-1"></i> {price}
          </p>
        </div>
      </div>
    </div>
  );
};

export default OfferCard;
