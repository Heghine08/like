import React from "react";

const PageNum: React.FC = () => {
  return (
    <div className="flex flex-row gap-[30px] justify-center mb-[50px]">
      <p>
        <i className="fa-solid fa-arrow-left text-gray-300"></i>
      </p>
      <button
        className="flex items-center justify-center mt-[3px] rounded-full w-[40px] h-[40px] border-0 bg-[#fd993a] text-white"
      >
        1
      </button>
      <p>2</p>
      <p>
        <i className="fa-solid fa-arrow-right text-gray-300"></i>
      </p>
    </div>
  );
};

export default PageNum;
