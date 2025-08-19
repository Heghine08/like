import React, { useEffect, useState } from "react";
import Logo from "./Logo";
import NavMenu from "./NavMenu";
import LanguageSelector from "./LanguageSelector";
import SearchBox from "./Input";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  const [visible, setVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleScroll = () => {
      if (window.scrollY > lastScrollY) {
        // scroll down → թաքցնում ենք
        setVisible(false);
      } else {
        // scroll up → ցույց ենք տալիս
        setVisible(true);
      }
      setLastScrollY(window.scrollY);

      // փոքր դիլեյ, որ թաքնվելու ու երևալու transition-ը "մարդու աչքին" բնական լինի
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setVisible(true);
      }, 150); // 150ms հետո auto վերադարձ
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearTimeout(timeout);
    };
  }, [lastScrollY]);

  return (
    <header
      className={`fixed top-0 left-0 w-full bg-white shadow-md z-50 transition-transform duration-300 ${
        visible ? "translate-y-0" : "-translate-y-full"
      }`}
    >
      <div className="max-w-[1200px] mx-auto px-5 py-3 flex items-center justify-between">
        <Logo />
        <NavMenu />
        <div className="flex items-center gap-6">
          <LanguageSelector />

          <Link to="/favorites">
            <i className="fa-regular fa-heart text-lg text-gray-600 hover:text-red-500 transition cursor-pointer"></i>
          </Link>

          <Link to="/login">
            <i className="fa-regular fa-user text-lg text-gray-600 hover:text-orange-500 transition cursor-pointer"></i>
          </Link>

          <SearchBox />
        </div>
      </div>
    </header>
  );
};

export default Header;
