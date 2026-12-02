import { Link, useOutletContext } from "react-router";
import CartItem from "./CartItem/CartItem";
import "./Cart.css";
import { useState } from "react";

function Cart () {
  const {cart} = useOutletContext();
  let [total, setTotal] = useState(0);

  function calculateTotal(newtotal) {
    setTotal((prev) => {
      let number = prev + newtotal;
      number.toFixed(2);
      return number
    });
  }

  return (
    <div className="cart">
      <div className="cartHeader">
        Cart Items
      </div>
      <div className="itemGrid">
          {
            cart.map((item) => {
              let num = 1;
              calculateTotal(item.price * num)
            return <CartItem key={item.id} product={item} quantity={num} totalling={calculateTotal}/>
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
