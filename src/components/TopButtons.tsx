import React from "react";

export default function TopButtons(): JSX.Element {
  return (
    <div className="flex justify-center mt-8 mr-[650px]">
      <div className="flex gap-2.5">
        <div className="flex items-center">
          <button className="flex items-center gap-2 px-5 py-2 rounded-full text-sm border border-gray-300 bg-white hover:bg-gray-100 transition-colors">
            Քարտեզ <i className="fa-regular fa-map"></i>
          </button>
        </div>
        <div className="flex items-center">
          <button className="w-10 h-10 rounded-full p-0 flex items-center justify-center border border-gray-300 bg-white hover:bg-gray-100 transition-colors">
            <i className="fa-solid fa-calendar-days text-[16px] text-gray-600"></i>
          </button>
        </div>
      </div>
    </div>
  );
}
