import React, { useContext } from "react";
import { ProductContext } from "../Context/ProductContext";
import { FiMinus } from "react-icons/fi";
import { FiPlus } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";

const Cart = () => {
  const { cart, cartSummary, increaseQty, decreaseQty, RemoveCart } =
    useContext(ProductContext);
  console.log("Isi cart:", cart);
  return (
    <div className="font-display absolute text-Text-main  top-30 p-8 bg-Background min-h-screen w-full">
      <h1 className="text-5xl font-bold mb-7">Your Cart</h1>
      {cart.length === 0 ? (
        <p className="text-center mt-16 text-4xl">
          Your cart is empty
          <FaShoppingCart className="md:text-3xl text-6xl mx-auto mt-5" />
        </p>
      ) : (
        <div>
          <div className="flex flex-col items-center gap-5">
            {cart.map((item) => {
              return (
                <div key={item.id}>
                  <div className="flex items-center gap-5">
                    <img
                      src={item.image}
                      alt=""
                      className="rounded-xl w-[90px] h-[90px]"
                    />
                    <div>
                      <p className="w-[160px] font-bold mb-2 leading-5">
                        {item.title}
                      </p>
                      <p>${item.price}</p>
                    </div>
                    <div className="flex items-center gap-5 bg-white px-2 ">
                      <button
                        className="cursor-pointer"
                        disabled={item.quantity === 1}
                      >
                        <FiMinus onClick={() => decreaseQty(item.id)} />
                      </button>
                      <p className="bg-Primary px-3 py-1">{item.quantity}</p>
                      <button className="cursor-pointer">
                        <FiPlus onClick={() => increaseQty(item.id)} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <p
            className="text-end hover:underline duration-300 cursor-pointer"
            onClick={RemoveCart}
          >
            Remove
          </p>
          <div>
            <h1 className="font-bold my-3">Cart Summary</h1>
            <div className="flex justify-between ">
              <p>Total Items</p>
              <p>{cartSummary.count}</p>
            </div>
            <hr className="text-Primary my-1" />
            <div className="flex items-center justify-between">
              <p>SubTotal</p>
              <p>${cartSummary.subTotal.toFixed(2)}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cart;
