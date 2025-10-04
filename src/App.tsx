import Navbar from "@/scenes/Navbar/Navbar";
import { useState } from "react";
import { Route, Routes } from "react-router-dom";
import { SelectedPage } from "@/shared/types";

export default function App() {
  const [selectedPage, setSelectedPage] = useState<SelectedPage>(
    SelectedPage.Home,
  );

  return (
    <Routes>
      <Route
        path="/"
        element={
          <div className="app bg-gray-20">
            <Navbar
              selectedPage={selectedPage}
              setSelectedPage={setSelectedPage}
            />
          </div>
        }
      />
    </Routes>
  );
}
