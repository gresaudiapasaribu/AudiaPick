import React, { useContext } from "react";
import { ProductContext } from "../Context/ProductContext";
import { FaStar } from "react-icons/fa";

const BestSellingProducts = () => {
  const { apiData } = useContext(ProductContext);
  return (
    <div className="p-8 font-display md:px-10">
      <p className="text-Text-main font-bold text-2xl">Bestselling <span className="italic">Products</span></p>
      <p className="text-Text-main">
        Discover the pieces everyone’s loving right now. From effortless staples
        to eye-catching accents — always in style. Shop our bestsellers and find
        your next favorite look.
      </p>
      <div className="flex flex-wrap gap-3 mt-6 cursor-pointer">
        {apiData.map((data) => {
          return (
            data.rating.rate > 3.9 && (
              <div className="shadow bg-muted p-2 rounded-sm">
                <div>
                  <img src={data.image} alt="" className="w-20 h-20 object- " />
                  <div className="flex">
                    <FaStar className="text-yellow-500 text-[10px] mt-2" />
                    <FaStar className="text-yellow-500 text-[10px] mt-2" />
                    <FaStar className="text-yellow-500 text-[10px] mt-2" />
                    <FaStar className="text-yellow-500 text-[10px] mt-2" />
                    <FaStar className="text-yellow-500 text-[10px] mt-2" />
                  </div>
                  <p className="text-[15px] mt-2 text-Text-main">
                    {data.title.slice(0, 10)}
                  </p>
                </div>
              </div>
            )
          );
        })}
      </div>
    </div>
  );
};

export default BestSellingProducts;
