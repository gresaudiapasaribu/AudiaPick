import React, { useContext, useEffect, useState } from "react";
import { IoIosMenu } from "react-icons/io";
import { LiaTimesSolid } from "react-icons/lia";
import { FaShoppingCart } from "react-icons/fa";
import { ProductContext } from "../Context/ProductContext";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const { cartSummary, setFilterProduct } = useContext(ProductContext);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 90) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);
  return (
    <div
      className={`w-full rounded-b-lg flex items-center justify-between px-8 py-5 fixed top-0 left-0 z-50 transition-all duration-300 ${
        isScrolled ? "bg-Primary shadow-md" : " "
      }`}
    >
      {/* logo */}
      <div className="flex gap-20">
        <Link to={"/"} className="text-2xl font-bold text-white cursor-pointer">
          AudiaPick
        </Link>
        <ul className="hidden md:flex items-center gap-5">
          <li className="bg-white/25 px-3 font-semibold  py-0.5 rounded-full cursor-pointer">
            Home
          </li>
          <li
            onClick={() => setFilterProduct("men's clothing")}
            className="bg-white/25 px-3 font-semibold  py-0.5 rounded-full cursor-pointer"
          >
            Men
          </li>
          <li
            onClick={() => setFilterProduct("women's clothing")}
            className="bg-white/25 px-3 font-semibold  py-0.5 rounded-full cursor-pointer"
          >
            Woman
          </li>
          <li
            onClick={() => setFilterProduct("jewelery")}
            className="bg-white/25 px-3 font-semibold  py-0.5 rounded-full cursor-pointer"
          >
            Jewelry
          </li>
          <li
            onClick={() => setFilterProduct("electronics")}
            className="bg-white/25 font-semibold px-3 py-0.5 rounded-full cursor-pointer"
          >
            Electronics
          </li>
        </ul>
      </div>
      <div className="flex gap-5 items-center relative">
        <Link to={"/cart"} className="cursor-pointer">
          <FaShoppingCart className="md:text-3xl text-2xl" />
          <div className="absolute -top-1 left-5 bg-Text-main w-4 h-4 flex items-center justify-center rounded-full">
            <p className="text-[11px]">{cartSummary.count}</p>
          </div>
        </Link>
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <IoIosMenu className="text-3xl cursor-pointer text-white" />
          ) : (
            <LiaTimesSolid className="text-3xl cursor-pointer text-white" />
          )}
        </button>
      </div>
    </div>
  );
};

export default Navbar;
