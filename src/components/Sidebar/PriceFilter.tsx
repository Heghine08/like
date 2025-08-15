import { useEffect, useState } from "react";

interface Currency {
  id: string | number;
  label?: string;
  icon?: string;
  class?: string;
}

const PriceFilter: React.FC = () => {
  const [currencies, setCurrencies] = useState<Currency[]>([]);

  useEffect(() => {
    fetch("https://amaranoc-tailwind-d63d6-default-rtdb.firebaseio.com/currencies.json")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCurrencies(data);
        } else if (data && typeof data === "object") {
          setCurrencies(Object.values(data) as Currency[]);
        }
      })
      .catch((error) => {
        console.error("Error fetching currencies:", error);
      });
  }, []);

  return (
    <div className="price-section">
      <div className="flex items-center gap-[50px] ml-2">
        <h4 className="price-title">Արժեք</h4>
        <div className="flex gap-2.5">
          {currencies.map(({ id, label, icon, class: className }) => (
            <div
              key={id}
              className={`currency border border-gray-300 p-1.5 px-2.5 rounded-full cursor-pointer hover:bg-gray-300 ${className || ""}`}
            >
              {icon ? <i className={`fa-solid ${icon}`}></i> : label}
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-row gap-2.5 mb-5">
        <input
          className="w-[100px] h-10 rounded-lg border border-gray-300 text-[#101623b3] font-semibold ml-4 px-2"
          type="text"
          placeholder="Սկսած"
        />
        <p>-</p>
        <input
          className="w-[100px] h-10 rounded-lg border border-gray-300 text-[#101623b3] font-semibold ml-4 px-2"
          type="text"
          placeholder="Մինչև"
        />
      </div>
    </div>
  );
};

export default PriceFilter;
