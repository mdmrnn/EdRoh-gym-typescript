import Navbar from "@/scenes/navbar/Navbar";
import { useEffect, useState } from "react";
import { Route, Routes } from "react-router-dom";
import { SelectedPage } from "@/shared/types";
import Home from "@/scenes/Home";
import Benefits from "./scenes/benefits/Benefits";
import useMediaQuery from "./hooks/useMediaQuery";
import OurClasses from "./scenes/ourclasses/OurClasses";
import ContactUs from "./scenes/ContactUs";
import Footer from "./scenes/Footer";

export default function App() {
  const [selectedPage, setSelectedPage] = useState<SelectedPage>(
    SelectedPage.Home,
  );
  const [isTopOfPage, setIsTopOfPage] = useState<boolean>(true);
  const isAboveMediumScreens = useMediaQuery("(min-width: 1060px)");

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY === 0) {
        setIsTopOfPage(true);
        setSelectedPage(SelectedPage.Home);
      } else {
        setIsTopOfPage(false);
      }
    }

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app bg-gray-20">
            <Navbar
              isTopOfPage={isTopOfPage}
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
              isAboveMediumScreens={isAboveMediumScreens}
            />
            <Home
              setSelectedPage={setSelectedPage}
              isAboveMediumScreens={isAboveMediumScreens}
            />
            <Benefits setSelectedPage={setSelectedPage} />
            <OurClasses setSelectedPage={setSelectedPage} />
            <ContactUs setSelectedPage={setSelectedPage} />
            <Footer />
          </div>
        }
      />
    </Routes>
  );
}
