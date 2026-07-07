import { useContext } from "react";
import { CartContext } from "../context/CartContext";

function ProductCard({ product }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="card">
      <div style={{ fontSize: "70px" }}>📦</div>

      <h2>{product.name}</h2>

      <p><strong>₹ {product.price}</strong></p>

      <p>Category: {product.category || "General"}</p>

      <p>Stock: {product.stock}</p>

      <button onClick={() => addToCart(product)}>
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;