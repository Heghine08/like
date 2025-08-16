import React from "react";
import { useFavoritesStore } from "../components/Offers/favoritesStore";
import OfferCard from "../components/Offers/OfferCard";
import Header from "../components/Header/Header"; 

const FavoritesPage: React.FC = () => {
  const favorites = useFavoritesStore((state) => state.favorites);

  return (
    <>
      <Header />
      <div className="max-w-[1200px] mx-auto px-5 py-10">
        <h2 className="text-xl font-semibold mb-4">Նախընտրած տներ</h2>

        {favorites.length === 0 ? (
          <p className="text-gray-600">Դեռ ոչինչ չես ավելացրել</p>
        ) : (
          <div className="grid grid-cols-3 gap-5">
            {favorites.map((offer) => (
              <OfferCard
                key={offer.id}
                id={offer.id}
                image={offer.image}
                title={offer.title}
                price={ offer.price }
                people={offer.people}
              />
            ))}
          </div>
        )}
      </div>
    </>
  );
};

export default FavoritesPage;
