import OfferCard from './OfferCard';
import { offers } from './offers-data';

const OfferList: React.FC = () => {
  return (
    <div className="w-[900px] mx-auto">
      <h4 className="border-b border-gray-300 pb-2 mb-4">Լավագույն առաջարկներ</h4>

      <div className="grid grid-cols-3 gap-5">
        {offers.map((offer) => (
          <OfferCard
            key={offer.id}
            id={offer.id}
            image={offer.image}
            title={offer.title}
            price={offer.price}
            people={offer.people}
          />
        ))}
      </div>
    </div>
  );
};

export default OfferList;
