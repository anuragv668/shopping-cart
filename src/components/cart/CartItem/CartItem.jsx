import { useState, useOutletContext } from "react";
import "./CartItem.css";

function CartItem ({product, quantity, totalling}) {

  const [itemCount, setItemCount] = useState(quantity);
  
  function increaseCount () {
    setItemCount((prev) => prev + 1);
    totalling(product.price)
  }

  function decreaseCount () {
    setItemCount((prev) => {
      if (prev > 0) {
        return prev - 1;
      };
      return 0;
    });
    if (itemCount != 0) {
      totalling( -product.price)
    }
      }


  return (
    <div className="cartItem">

       <div className="cartItemImage">
         <img src={product.image}/>
       </div>
       <div className="cartItemTitle">
         {product.title}
       </div>
       <div className="CartItemPrice">
         ${product.price}
       </div>
       <div className="quantityControl">
          <button className="quantityBtns" onClick={() => increaseCount()}>+</button>
         <div className="cartItemCount">
           X{itemCount} 
         </div>
          <button className="quantityBtns" onClick={() => decreaseCount()}>-</button>
       </div>
       

    </div>
  );
 }

export default CartItem;

