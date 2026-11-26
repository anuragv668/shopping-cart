import "./CartItem.css";

function CartItem ({product, quantity}) {

   return (
     <div className="cartItem">

        <div class="cartItemImage">
          <img src={product.image}/>
        </div>
        <div className="cartItemTitle">
          {product.title}
        </div>
        <div className="CartItemPrice">
          ${product.price}
        </div>
        <div className="cartItemCount">
          X{quantity} 
        </div>

     </div>
   );
 }

export default CartItem;

