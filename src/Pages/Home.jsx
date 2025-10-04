import React from "react";
import Navbar from "../Components/Navbar";
import HeroSection from "../Components/HeroSection";
import BestSellingProducts from "../Components/BestSellingProducts";
import ProductCard from "../Components/ProductCard";

const Home = () => {
  return (
    <div className="font-display">
      <HeroSection />
      <BestSellingProducts />
      <ProductCard />
    </div>
  );
};

export default Home;
