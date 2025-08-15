import { useEffect, useState } from "react";

interface Region {
  name: string;
  house?: string | number; 
}

export default function RegionFilter() {
  const [regions, setRegions] = useState<Region[]>([]);

  useEffect(() => {
    fetch("https://amaranoc-tailwind-d63d6-default-rtdb.firebaseio.com/regions.json")
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          const dataArray = Object.values(data) as Region[];
          setRegions(dataArray);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <div className="region-section">
      <h4 className="ml-2">Տարածաշրջան</h4>
      <div className="h-[180px] overflow-y-scroll leading-[34px] text-[#101623b3] ml-2 mb-5">
        {regions.map((item, index) => (
          <label key={index} className="block">
            <input type="checkbox" className="mr-1" />
            {item.name} {item.house}
          </label>
        ))}
      </div>
    </div>
  );
}
