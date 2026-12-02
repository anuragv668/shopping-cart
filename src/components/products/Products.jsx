import useFetch from "./useFetch/useFetch";
import Item from "./items/Item";
import "./Products.css";
import { useOutletContext } from "react-router";

function Products () {
  const {cart, item} = useOutletContext();
  const {products, error, loading} = item;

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
