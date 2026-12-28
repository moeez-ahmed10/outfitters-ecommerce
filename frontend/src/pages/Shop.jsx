import { useState } from "react";

function Shop({ products }) {
  const [category, setCategory] = useState("All");
  let shownProducts = [];
  for (let i = 0; i < products.length; i++) {
    let product = products[i];
    if (category === "All" || product.category === category) {
      shownProducts.push(product);
    }
  }

  return (
    <section className="page">
      <p className="small-title">OUR COLLECTION</p>
      <h1>Shop Products</h1>
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option>All</option>
        <option>Men</option>
        <option>Women</option>
        <option>Accessories</option>
      </select>
      <div className="product-grid">
        {shownProducts.map((product) => (
          <div className="product-card" key={product._id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <strong>Rs. {product.price}</strong>
          </div>
        ))}
      </div>
      {shownProducts.length === 0 && <p>No products found.</p>}
    </section>
  );
}

export default Shop;