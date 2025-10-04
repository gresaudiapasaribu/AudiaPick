import React from "react";
import { Route, Routes } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Home from "./Pages/Home";
import bgHero from "./assets/images/bgHero.webp";
import Cart from "./Pages/Cart";
import Detail from "./Pages/Detail";

const App = () => {
  return (
    <div className="relative bg-Background h-auto">
      <img
        src={bgHero}
        alt=""
        className="h-[50vh] md:h-[60vh] w-full object-cover object-bottom md:object-bottom-left"
      />
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cart" element={<Cart/>} />
        <Route path="/detail/:id" element={<Detail/>} />
      </Routes>
    </div>
  );
};

export default App;
