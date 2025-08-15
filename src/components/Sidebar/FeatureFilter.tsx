import { useEffect, useState } from "react";

export default function FeatureFilter() {
  const [features, setFeatures] = useState<string[]>([]);

  useEffect(() => {
    fetch("https://amaranoc-tailwind-d63d6-default-rtdb.firebaseio.com/features.json")
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setFeatures(data as string[]);
        } else {
          console.warn("features-ը array չի։", data);
        }
      })
      .catch((error) => {
        console.error("Error fetching features:", error);
      });
  }, []);

  return (
    <>
      <h4 className="ml-[10px]">Առավելություններ</h4>
      <div className="h-[180px] overflow-y-scroll leading-[34px] text-[rgba(16,22,35,0.7)] ml-[10px] mb-[20px]">
        {features.map((feature, index) => (
          <label key={index} className="block">
            <input type="checkbox" className="mr-2" />
            {feature}
          </label>
        ))}
      </div>
    </>
  );
}
