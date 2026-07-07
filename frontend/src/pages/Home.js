import ProductList from "../components/ProductList";

function Home() {
  return (
    <div>
      <div className="hero">
        <h1>Welcome to MyStore</h1>
        <p>Find the best electronics at unbeatable prices.</p>
        <button>Shop Now</button>
      </div>

      <ProductList />
    </div>
  );
}

export default Home;