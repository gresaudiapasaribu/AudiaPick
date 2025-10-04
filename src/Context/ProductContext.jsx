import { createContext, useEffect, useState } from "react";

export const ProductContext = createContext();

export const ProductContextProvider = ({ children }) => {
  const [apiData, setApiData] = useState([]);
  const [cart, setCart] = useState([]);
  const [cartSummary, setCartSummary] = useState({ count: 0, subTotal: 0 });
  const [filterProduct, setFilterProduct] = useState(null);
  const getData = async () => {
    try {
      const ress = await fetch("https://fakestoreapi.com/products");
      const data = await ress.json();
      setApiData(data);
    } catch (err) {
      console.log(err);
    }
  };
  const addToCart = (product) => {
    setCart((prevCart) => {
      const itemIncart = prevCart.find((item) => item.id === product.id);
      if (itemIncart) {
        return prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  };
  useEffect(() => {
    getData();
  }, []);
  const resultCartSummary = () => {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const subTotal = cart.reduce(
      (total, item) => total + item.quantity * item.price,
      0
    );
    setCartSummary({ count, subTotal });
  };
  useEffect(() => {
    resultCartSummary();
  }, [cart]);

  const increaseQty = (productId) => {
    setCart((prevCart) =>
      prevCart.map((item) =>
        item.id === productId ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };
  const decreaseQty = (productId) => {
    setCart((prevCart) => {
      const itemIncart = prevCart.find((item) => item.id === productId);
      if (!itemIncart) return prevCart;
      if (itemIncart.quantity === 1) {
        // jika jumlah nya 1 hapus item
        return prevCart.filter((item) => item.id !== productId);
      } else {
        return prevCart.map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item
        );
      }
    });
  };
  const RemoveCart = () => {
    setCart([]);
  };

  const filteredProduct = filterProduct
    ? apiData.filter((item) => item.category === filterProduct)
    : apiData;
  return (
    <ProductContext.Provider
      value={{
        apiData,
        cart,
        addToCart,
        cartSummary, 
        increaseQty,
        decreaseQty,
        RemoveCart,
        filteredProduct,
        setFilterProduct,
      }}
    >
      {children}
    </ProductContext.Provider>
  );
};
