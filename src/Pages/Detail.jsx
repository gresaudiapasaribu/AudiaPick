import React, { useContext } from "react";
import { Link, useParams } from "react-router-dom";
import { ProductContext } from "../Context/ProductContext";
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import { FaRegStar } from "react-icons/fa6";

const Detail = () => {
  const { id } = useParams();
  const { apiData } = useContext(ProductContext);
  const selectedProduct = apiData.find((item) => item.id === parseInt(id));
  if (!selectedProduct) return <p className="text-Text-main">Loading...</p>;
  const { addToCart } = useContext(ProductContext);
  const renderStars = (rating) => {
    const stars = [];
    for (let i = 1; i <= 5; i++) {
      if (rating >= i) {
        stars.push(<FaStar key={i} />);
      } else if (rating >= i - 0.5) {
        stars.push(<FaStarHalfAlt key={i} />);
      } else {
        stars.push(<FaRegStar key={i} />);
      }
    }
    return stars;
  };
  return (
    <div className="font-display text-Text-main px-8 py-3 absolute top-30 min-h-screen bg-Background md:px-24">
      <Link className="underline text-sm cursor-pointer" to={"/"}>
        Back to Home
      </Link>
      <div className="flex mt-8 gap-5">
        <div className="w-1/2">
          <img
            src={selectedProduct.image}
            alt=""
            className="rounded-2xl shadow"
          />
          <p className="mt-3">Elecronics</p>
        </div>
        <div className="w-1/2 ">
          <p className="text-3xl ">{selectedProduct.title}</p>
          <div className="flex gap-3 items-center my-3">
            <div className="flex gap-1 text-yellow-500">
              {renderStars(selectedProduct.rating.rate)}
            </div>
            <p className="">({selectedProduct.rating.count})</p>
          </div>
          <p className="text-2xl">${selectedProduct.price}</p>
          <p className="mt-3">{selectedProduct.description}</p>
          <button
            onClick={() => {
              addToCart(selectedProduct.id);
            }}
            className="px-3 py-1 rounded-md mt-5 w-full bg-Primary hover:bg-Primary/80 duration-200 cursor-pointer"
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default Detail;
