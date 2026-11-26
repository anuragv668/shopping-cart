import useFetch from "./useFetch/useFetch";
import Item from "./items/Item";
import "./Products.css";

function Products () {
  const item = useFetch('https://fakestoreapi.com/products');
  const {products, error, loading} = item;
 
  return <div className="productpage">
    {error ? <p>Error</p> :(
      loading ? <p>Loading...</p> :
        (
          <div className="products">
          {
            products.map((item) => {
            return <Item key={item.id} product={item}  />
            })
          }
          </div>
        )
    )}
  </div>
}

export default Products
