import React, { useState } from "react";

export default function SearchForm() {
  const [name, setName] = useState<string>("");
  const [phone, setPhone] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log({ name, phone, email });
  };

  return (
    <div
      className="relative w-full min-h-[550px] bg-[url('https://amaranoc.am/images/footer/home-add-application.png')]  bg-cover bg-center flex items-center justify-center px-4"
    >
      <div
        className="absolute top-[80px] w-full max-w-[1000px] bg-white/10 backdrop-blur-[10px] text-white text-center rounded-[16px] border border-white/20 px-[100px] py-[100px]"
      >
        <h1 className="text-[32px] font-bold tracking-wide mb-2 leading-none">
          ՏԵՂԱԴՐԵԼ ՀԱՅՏԱՐԱՐՈՒԹՅՈՒՆ
        </h1>
        <p className="text-[16px] mb-[30px]">
          Մուտքագրեք Ձեր տվյալները նշված դաշտերում և մենք կկապնվենք Ձեզ հետ
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-wrap gap-[12px] justify-center"
        >
          <input
            type="text"
            placeholder="Անուն Ազգանուն"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="flex-1 min-w-[220px] px-3 py-[12px] rounded-[8px] border border-gray-300 bg-transparent text-white placeholder-white"
          />
          <input
            type="text"
            placeholder="Հեռախոսահամար"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="flex-1 min-w-[220px] px-3 py-[12px] rounded-[8px] border border-gray-300 bg-transparent text-white placeholder-white"
          />
          <input
            type="text"
            placeholder="Էլ. հասցե"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="flex-1 min-w-[220px] px-3 py-[12px] rounded-[8px] border border-gray-300 bg-transparent text-white placeholder-white"
          />
          <button
            type="submit"
            className="bg-[#f47b20] text-white px-6 py-[12px] rounded-full transition duration-300 hover:bg-[#d96a1c]"
          >
            Ուղարկել
          </button>
        </form>
      </div>
    </div>
  );
}
