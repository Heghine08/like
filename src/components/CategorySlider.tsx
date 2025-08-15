import React, { useEffect, useRef, useState } from "react";

interface Category {
  label: string;
  icon: string;
}

export default function CategorySlider(): JSX.Element {
  const [categories, setCategories] = useState<Category[]>([]);
  const sliderRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    fetch(
      "https://amaranoc-tailwind-d63d6-default-rtdb.firebaseio.com/categories.json"
    )
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setCategories(data);
        } else {
          console.warn("categories-ը array չի։", data);
        }
      })
      .catch((error) => {
        console.error("Error fetching categories:", error);
      });
  }, []);

  const scroll = (offset: number) => {
    sliderRef.current?.scrollBy({ left: offset, behavior: "smooth" });
  };

  return (
    <div className="flex items-center mt-4 px-2 relative w-[900px] border-y border-gray-300">
      <button
        className="bg-white border border-gray-300 rounded-full text-xl px-2.5 py-1 shadow-sm cursor-pointer z-10 select-none"
        onClick={() => scroll(-150)}
      >
        ‹
      </button>

      <div
        className="flex gap-5 overflow-x-auto scroll-smooth p-2 scrollbar-hide"
        ref={sliderRef}
      >
        {categories.map((category, i) => (
          <div
            key={i}
            className="flex flex-col items-center text-center cursor-pointer min-w-[80px]"
          >
            <img
              src={category.icon}
              alt={category.label}
              className="w-10 h-10 object-contain mb-1.5"
            />
            <span>{category.label}</span>
          </div>
        ))}
      </div>

      <button
        className="bg-white border border-gray-300 rounded-full text-xl px-2.5 py-1 shadow-sm cursor-pointer z-10 select-none"
        onClick={() => scroll(150)}
      >
        ›
      </button>
    </div>
  );
}
