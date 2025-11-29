import React, { useContext } from "react";
import { CartContext } from "../context/CartContext.jsx";

const CartPage = () => {
  const { cartItems, removeFromCart, clearCart } = useContext(CartContext);
  const total = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  return (
    <div className="container mt-4">
      <h1 className="text-center mb-4">Your Cart</h1>
      {cartItems.length === 0 ? (
        <p className="text-center">Cart is empty</p>
      ) : (
        <>
          {cartItems.map(item => (
            <div key={item.id} className="card mb-2 p-2">
              <div className="d-flex align-items-center justify-content-between">
                <div className="d-flex align-items-center">
                  <img
                    src={item.image}
                    alt={item.name}
                    style={{ width: "60px", marginRight: "10px" }}
                  />
                  <div>
                    <h5>{item.name}</h5>
                    <p>Qty: {item.quantity} | Price: ${item.price}</p>
                  </div>
                </div>
                <button className="btn btn-danger" onClick={() => removeFromCart(item.id)}>Remove</button>
              </div>
            </div>
          ))}
          <h4 className="text-end mt-3">Total: ${total.toFixed(2)}</h4>
          <div className="d-flex justify-content-end mt-2 gap-2">
            <button className="btn btn-danger" onClick={clearCart}>Clear Cart</button>
            <button className="btn btn-success">Checkout</button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;
