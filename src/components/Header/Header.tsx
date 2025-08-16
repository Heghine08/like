import React from "react";
import Logo from "./Logo";
import NavMenu from "./NavMenu";
import LanguageSelector from "./LanguageSelector";
import SearchBox from "./Input";
import { Link } from "react-router-dom";

const Header: React.FC = () => {
  return (
    <header>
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
