import { useEffect, useState } from "react";

interface NavLink {
  id: string | number;
  url: string;
  name: string;
}

const NavMenu: React.FC = () => {
  const [navLinks, setNavLinks] = useState<NavLink[]>([]);

  useEffect(() => {
    fetch("https://amaranoc-tailwind-d63d6-default-rtdb.firebaseio.com/navLinks.json")
      .then((res) => res.json())
      .then((data) => {
        if (data) {
          const linksArray: NavLink[] = Object.values(data);
          setNavLinks(linksArray);
        }
      })
      .catch(console.error);
  }, []);

  return (
    <nav className="flex gap-12">
      {navLinks.map((link, index) => (
        <a
          href={link.url}
          key={link.id ?? index}
          className="
            text-gray-800 
            font-medium 
            text-[17px] 
            
            border-b-2 
            border-transparent 
            transition-colors 
            duration-300 
            hover:border-yellow-600
          "
        >
          {link.name}
        </a>
      ))}
    </nav>
  );
};

export default NavMenu;
