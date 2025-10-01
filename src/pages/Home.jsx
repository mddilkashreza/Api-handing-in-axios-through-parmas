import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function Home() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // Get first 3 products only
    axios.get("https://fakestoreapi.com/products?limit=3")
      .then(res => setProducts(res.data))
      .catch(err => console.error(err));
  }, []);

  return (
    <div>
      <h2>Home Page</h2>
      <div style={{ display: "flex", gap: "20px" }}>
        {products.map(product => (
          <div key={product.id} style={{ border: "1px solid #ccc", padding: "10px", width: "200px" }}>
          <Link to={`/product/${product.id}`}>
            <img src={product.image} alt={product.title} style={{ width: "100px", height: "100px" }} />
          </Link>
            <h4>{product.title.slice(0, 20)}...</h4>
            <p>Price: ${product.price}</p>
            <Link to={`/product/${product.id}`}>
              <button>Read More</button>
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Home;
