import type { InputHTMLAttributes } from "react";

const Input = (props: InputHTMLAttributes<HTMLInputElement>) => {
  return (
    <div className="relative">
      <input
        {...props}
        className="py-3 px-4 border border-gray-300 rounded-full text-[17px] w-full"
      />
      <i className="fa-solid fa-magnifying-glass text-gray-500 text-sm absolute right-2 top-1/2 -translate-y-1/2"></i>
    </div>
  );
};

export default Input;
