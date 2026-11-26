import { Link, useOutletContext } from "react-router";
import CartItem from "./CartItem/CartItem";
import "./Cart.css";
import { useState } from "react";

function Cart () {
  const {cart} = useOutletContext();
  let [total, setTotal] = useState(0);

  function calculateTotal(newtotal) {
    setTotal((prev) => prev + newtotal);
  }

  return (
    <div className="cart">
      <div className="cartHeader">
        Cart Items
      </div>
      <div className="itemGrid">
          {
            cart.map((item) => {
              calculateTotal(item.product.price * item.itemCount)
            return <CartItem key={item.product.id} product={item.product} quantity={item.itemCount}/>
            })
          }
      </div>
      <div className="cartFooter">
        <div className="total">
          Your total : ${total}
        </div>
        <button className="checkOut">CheckOut</button>
      </div>
    </div>
  )
}
export default Cart
