import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="relative w-full bg-[#0e121e] text-white text-center pt-[60px] px-5 min-h-[450px]">
      <div className="relative z-10">
        <h2 className="text-[32px] mb-[20px] tracking-wide">ԿՈՆՏԱԿՏՆԵՐ</h2>
        <div className="flex flex-wrap justify-center gap-[20px] mb-[20px]">
          <span className="whitespace-nowrap">
            <i className="fa-solid fa-phone mr-1"></i> 041-611-611 / 044-611-611
          </span>
          <span className="whitespace-nowrap">
            <i className="fa-solid fa-envelope mr-1"></i> address.amaranoc@gmail.com
          </span>
          <span className="whitespace-nowrap">
            <i className="fa-brands fa-instagram mr-1"></i> amaranoc.am
          </span>
          <span className="whitespace-nowrap">
            <i className="fa-brands fa-facebook-f mr-1"></i> amaranoc.am
          </span>
          <span className="whitespace-nowrap">
            <i className="fa-solid fa-location-dot mr-1"></i> Թումանյան 5
          </span>
        </div>
        <a
          href="#"
          className="text-white underline text-[14px]"
        >
          Գաղտնիության քաղաքականություն
        </a>
      </div>

      <div
        className="absolute bottom-0 left-0 w-full h-[150px] bg-[url('https://amaranoc.am/_next/image?url=%2Fimages%2Ffooter%2Ffooter-background.png&w=1920&q=75')] bg-no-repeat bg-bottom bg-cover mt-[152px]"
      />
    </footer>
  );
};

export default Footer;
