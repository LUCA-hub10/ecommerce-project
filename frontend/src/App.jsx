import React, { useState, useContext } from "react";
import { CartProvider, CartContext } from "./context/CartContext.jsx";
import Products from "./pages/Products.jsx";
import CartPage from "./pages/CartPage.jsx";
import Navbar from "./components/Navbar.jsx";
import Toast from "./components/Toast.jsx";

function App() {
  const [page, setPage] = useState("products");

  return (
    <CartProvider>
      <Navbar setPage={setPage} />
      {page === "products" && <Products />}
      {page === "cart" && <CartPage />}
      <CartConsumerToast />
    </CartProvider>
  );
}

// Toast connected to CartContext
const CartConsumerToast = () => {
  const { toastMessage, showToast } = useContext(CartContext);
  return <Toast message={toastMessage} show={showToast} />;
};

export default App;
