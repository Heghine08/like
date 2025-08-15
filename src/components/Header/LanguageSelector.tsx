import React, { useState } from 'react';
import { FaGlobe } from "react-icons/fa";

export default function LanguageSelector() {
  const [open, setOpen] = useState(false);
  const [selectedLang, setSelectedLang] = useState<React.ReactNode>(<FaGlobe size={20} />);

  const handleSelect = (lang: string) => {
    let icon: React.ReactNode;
    switch (lang) {
      case "հայ":
        icon = <span role="img" aria-label="Armenian Flag"></span>;
        break;
      case "ру":
        icon = <span role="img" aria-label="Russian Flag"></span>;
        break;
      case "en":
        icon = <span role="img" aria-label="English Flag"></span>;
        break;
      default:
        icon = <FaGlobe size={20} />;
    }
    setSelectedLang(icon);
    setOpen(false);
  };

  return (
    <div className="relative inline-block">
      <button
        onClick={() => setOpen(!open)}
        className="bg-transparent border-0 text-lg cursor-pointer"
        aria-haspopup="true"
        aria-expanded={open}
      >
        {selectedLang}
      </button>

      {open && (
        <ul className="absolute top-9 left-0 bg-white border border-gray-300 rounded-lg shadow-md list-none p-2 w-24 z-50">
          <li
            onClick={() => handleSelect("հայ")}
            className="px-3 py-1.5 cursor-pointer hover:bg-gray-200 flex items-center gap-2"
          >
            <span role="img" aria-label="Armenian Flag"></span> հայ
          </li>
          <li
            onClick={() => handleSelect("ру")}
            className="px-3 py-1.5 cursor-pointer hover:bg-gray-200 flex items-center gap-2"
          >
            <span role="img" aria-label="Russian Flag"></span> ру
          </li>
          <li
            onClick={() => handleSelect("en")}
            className="px-3 py-1.5 cursor-pointer hover:bg-gray-200 flex items-center gap-2"
          >
            <span role="img" aria-label="English Flag"></span> en
          </li>
        </ul>
      )}
    </div>
  );
}
