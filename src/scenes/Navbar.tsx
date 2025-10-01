import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import Logo from "@/assets/Logo.png";
import { useState } from "react";

type Props = {};

const Navbar = (props: Props) => {
  const flexBetween = "flex items-center justify-between";
  const { isMenuOpen, setIsMenuOpen } = useState(false);

  return (
    <nav className="flex justify-center border-b-2 border-solid">
      <div className={`${flexBetween} fixed top-0 z-30 w-5/6 py-6`}>
        <div>
          <img src={Logo} alt="Logo" />
        </div>
        <div className="hidden md:block">
          <ul className="flex gap-x-6">
            <li>Home</li>
            <li>Benefits</li>
            <li>Our Classes</li>
            <li>Contact Us</li>
          </ul>
        </div>
        <div className="flex items-center gap-x-5">
          <span className="hidden md:block">Sign In</span>
          {isMenuOpen ? (
            <XMarkIcon
              className="size-8 rounded-full bg-amber-600 p-1.5 text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            />
          ) : (
            <Bars3Icon
              className="size-8 rounded-full bg-amber-600 p-1.5 text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            />
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
