import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

const Navbar = ({ setPage }) => {
  const { cartItems } = useContext(CartContext);
  const totalItems = cartItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
      <div className="container">
        <span className="navbar-brand" style={{ cursor: "pointer" }} onClick={() => setPage("products")}>
          MyShop
        </span>
        <div>
          <button className="btn btn-outline-light me-2" onClick={() => setPage("products")}>
            Products
          </button>
          <button className="btn btn-outline-light" onClick={() => setPage("cart")}>
            Cart ({totalItems})
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
