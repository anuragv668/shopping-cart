import "./items.css";
import { useOutletContext } from "react-router";

function Item ({product, inCart}) {
  const { addToCart} = useOutletContext();
  return (
    <div className="itemContainer">
      <div className="productImage">
        <img src={product.image} />
      </div>
      <div className="itemTitle">
        {product.title}
      </div>
      <div className="itemPrice">
        ${product.price}
      </div>

      <button className={inCart ? "added itemControls" : "itemControls"} disabled={inCart} onClick={() => {
          if (!inCart) {
            addToCart(product)
          } 
          }
      }>{inCart ? "Added" : "Add to Cart"}</button>
      
    </div>
  );
}  

 

export default Item;
