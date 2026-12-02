import { useState } from "react";
import { Link, Outlet } from "react-router"
import useFetch from "./components/products/useFetch/useFetch"
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const item = useFetch('https://fakestoreapi.com/products');
  function addToCart(item) {
    setCart(prev => [...prev, item] );
  }
  
  return (
    <>
      <div className="logo">
        <Link className="nav-link" to="/">
        The Shoppers Hub
        </Link>
      </div> 
      <nav>
          <Link className="nav-link" to="/">Homepage</Link>
          <Link className="nav-link" to="/products">Products</Link>
          <Link className="nav-link" to="/cart">Cart</Link>
      </nav>
      <Outlet context={{cart, addToCart, item}}/>
      <footer>
        <div className="contacts-title">
          Contacts us:
        </div>
        <div className="contacts">
          <div className="email">
            theshoppershub@tsh.com
          </div>
          <div className="number">
            xxx-xxx-xxx
          </div>
        </div>
        <div className="copyrights">
          Copyright (c) 2026 Author. All Rights Reserved.
        </div>
      </footer>
    </>
  )
}

export default App
