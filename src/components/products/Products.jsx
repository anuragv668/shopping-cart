import useFetch from "./useFetch/useFetch";
import Item from "./items/Item";
import "./Products.css";
import { useOutletContext } from "react-router";

function Products () {
  const item = useFetch('https://fakestoreapi.com/products');
  const {products, error, loading} = item;
  const {cart} = useOutletContext();
 
  return <div className="productpage">
    {error ? <p>Error</p> :(
      loading ? <p>Loading...</p> :
        (
          <div className="products">
          {
            products.map((item) => {
            return <Item key={item.id} product={item} inCart={cart.includes(item)} />
            })
          }
          </div>
        )
    )}
  </div>
}

export default Products
