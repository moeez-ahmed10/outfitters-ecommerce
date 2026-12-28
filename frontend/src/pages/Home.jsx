import { Link } from "react-router-dom";

function Home({ products }) {
  return (
    <div>
      <section className="hero">
        <p className="small-title">NEW SEASON COLLECTION</p>
        <h1>Style That Feels Like You</h1>
        <p>Discover modern clothing for every occasion.</p>
        <Link to="/shop" className="button">
          SHOP NOW
        </Link>
      </section>
      <section className="page">
        <h2>Featured Products</h2>
        <div className="product-grid">
          {products.slice(0, 3).map((product) => (
            <div className="product-card" key={product._id}>
              <img src={product.image} alt={product.name} />
              <h3>{product.name}</h3>
              <p>Rs. {product.price}</p>
            </div>
          ))}
        </div>
        {products.length === 0 && <p>No products available.</p>}
      </section>
    </div>
  );
}

export default Home;