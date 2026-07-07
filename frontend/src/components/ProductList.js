import { useEffect, useState } from "react";
import ProductCard from "./ProductCard";
import { getProducts } from "../services/productService";

function ProductList() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const response = await getProducts();

      console.log("========== DEBUG ==========");
      console.log("Full Response:", response);
      console.log("Response Data:", response.data);
      console.log("Type:", typeof response.data);
      console.log("Is Array:", Array.isArray(response.data));
      console.log("Products Count:", response.data.length);
      console.log("===========================");

      setProducts(response.data);
    } catch (error) {
      console.error("Error fetching products:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <h2>Loading products...</h2>;
  }

  return (
    <div>
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>
        Our Products
      </h2>

      <div className="products">
        {products.length > 0 ? (
          products.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
            />
          ))
        ) : (
          <h3>No products found.</h3>
        )}
      </div>
    </div>
  );
}

export default ProductList;