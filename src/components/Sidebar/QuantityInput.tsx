import React, { useState } from "react";

interface QuantityInputProps {
  placeholder?: string;
}

const QuantityInput: React.FC<QuantityInputProps> = ({ placeholder = "1" }) => {
  const [value, setValue] = useState<number>(Number(placeholder) || 1);

  const decrease = () => {
    setValue((prev) => Math.max(prev - 1, 0)); // չի թողնում 0-ից ցածր
  };

  const increase = () => {
    setValue((prev) => prev + 1);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const num = parseInt(e.target.value, 10);
    if (!isNaN(num) && num >= 0) {
      setValue(num);
    } else if (e.target.value === "") {
      setValue(0);
    }
  };

  return (
    <div className="flex gap-[15px] ml-[10px] mb-[20px]">
      <button
        type="button"
        onClick={decrease}
        className="w-10 h-10 rounded-full bg-gray-300"
      >
        -
      </button>
      <input
        className="w-[60px] rounded border border-[#101623b3] text-center text-black"
        type="number"
        value={value}
        onChange={handleChange}
        min={0}
      />
      <button
        type="button"
        onClick={increase}
        className="w-10 h-10 rounded-full bg-gray-300"
      >
        +
      </button>
    </div>
  );
};

export default QuantityInput;
