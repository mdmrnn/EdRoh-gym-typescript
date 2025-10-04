import { Bars3Icon, XMarkIcon } from "@heroicons/react/24/solid";
import Logo from "@/assets/Logo.png";
import { useState } from "react";
import Link from "@/scenes/Navbar/Link";
import { SelectedPage } from "@/shared/types";

type Props = {
  selectedPage: SelectedPage;
  setSelectedPage: (value: SelectedPage) => void;
};

const Navbar = ({ selectedPage, setSelectedPage }: Props) => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);

  return (
    <nav>
      <div
        className={`fixed top-0 z-30 flex w-full justify-center border-1 py-6`}
      >
        <div className="flex w-5/6 gap-x-16">
          <img src={Logo} alt="Logo" />
          <div className="hidden w-full items-center justify-between gap-16 gap-x-8 text-sm md:flex">
            <Link
              page="Home"
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
            <Link
              page="Benefits"
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
            <Link
              page="Our Classes"
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
            <Link
              page="Contact Us"
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
            <div className="flex items-center gap-x-4">
              <span className="hidden md:block">Sign In</span>
              <button className="hidden rounded bg-amber-600 px-4 py-1 text-white md:block">
                Become a member
              </button>
            </div>
            <div>
              {isMenuOpen ? (
                <XMarkIcon
                  className="block size-7 rounded-full bg-amber-600 p-1.5 text-white md:hidden"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                />
              ) : (
                <Bars3Icon
                  className="block size-7 rounded-full bg-amber-600 p-1.5 text-white md:hidden"
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
