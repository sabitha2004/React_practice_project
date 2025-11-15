import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function CartPage() {
  const { state, dispatch } = useContext(CartContext);

  return (
    <div>
      <h3>My Cart</h3>
      {state.cart.length === 0 && <p>No items in cart</p>}
      {state.cart.map(item => (
        <div className="card p-3 mb-2" key={item.id}>
          <h5>{item.name}</h5>
          <p>Price: ₹{item.price}</p>
          <div className="d-flex align-items-center">
            <button
              className="btn btn-sm btn-secondary me-2"
              onClick={() => dispatch({ type: "UPDATE_QTY", payload: { id: item.id, qty: item.qty - 1 } })}
              disabled={item.qty === 1}
            >-</button>
            <span>{item.qty}</span>
            <button
              className="btn btn-sm btn-secondary ms-2"
              onClick={() => dispatch({ type: "UPDATE_QTY", payload: { id: item.id, qty: item.qty + 1 } })}
            >+</button>
            <button
              className="btn btn-danger ms-3"
              onClick={() => dispatch({ type: "REMOVE_FROM_CART", payload: item.id })}
            >Remove</button>
          </div>
        </div>
      ))}
    </div>
  );
}
