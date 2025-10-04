import React, { useContext } from "react";
import jewelryBg from "../assets/images/jewelryBg.webp";
import jewelry from "../assets/images/jewelry.webp";
import electronic from "../assets/images/electronic1.webp";
import { ProductContext } from "../Context/ProductContext";
import { GoPlus } from "react-icons/go";
import { Link } from "react-router-dom";

const ProductCard = () => {
  const { filteredProduct, addToCart } = useContext(ProductContext);
  return (
    <div className="">
      <img
        src={jewelryBg}
        className="h-[50vh] w-full object-bottom object-cover"
        alt=""
      />
      <div className="my-7 pl-8">
        <div className="mb-3">
          <p className="text-Text-main font-bold text-2xl ">
            Our Most Eye-Catching Picks{" "}
          </p>
          <p className="text-Text-main ">
            From bold silhouettes to timeless staples, find the look that speaks
            to you.
          </p>
        </div>
        <div className="flex  gap-5 overflow-x-auto hide-scroll cursor-pointer">
          {filteredProduct.map((data) => {
            return (
              <Link
                to={`/detail/${data.id}`}
                key={data.id}
                className="min-w-[150px] bg-Primary p-3 rounded-lg"
              >
                <img src={data.image} alt="" className="w-[120px] h-[120px] " />
                <p className="text-[15px] font-bold mt-3">
                  {data.title.slice(0, 20)}
                </p>
                <div className="flex justify-between mt-5">
                  <p>${data.price}</p>
                  <button
                    onClick={() => {
                      addToCart(data);
                    }}
                    className="inline-flex items-center cursor-pointer justify-between text-white rounded-full py-1 p-3 bg-Text-main"
                  >
                    <GoPlus />
                    <p className="text-sm">Cart</p>
                  </button>
                </div>
              </Link>
            );
          })}
        </div>
      </div>

      <div className="md:px-10">
        <div className="flex items-center gap-3 p-8">
          <div className="w-1/2 text-Text-main">
            <p className="font-bold text-xl leading-0 mb-3">
              Jewelry {""}
              <span className="font-semibold text-sm italic ">
                Timeless touches that speak softly
              </span>
            </p>
            <p>
              Elevate your everyday look with subtle elegance. Each piece is
              crafted to shine quietly, just like you.
            </p>
          </div>
          <img src={jewelry} alt="" className="w-1/2 h-[170px] md:h-[220px] object-cover" />
        </div>
        <div className="flex items-center gap-3 -mt-15 p-8">
          <img src={electronic} alt="" className="w-1/2 h-[170px] md:h-[220px] object-cover" />
          <div className="w-1/2 text-Text-main">
            <p className="font-bold text-xl leading-0 mb-3">
              Electronics{" "}
              <span className="font-semibold text-sm italic ">
                Smart, sleek, and built for ease.
              </span>
            </p>
            <p>
              Tech that blends into your life—effortlessly. Designed to
              simplify, not complicate.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
