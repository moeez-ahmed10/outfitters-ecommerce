function DataDisplay({ products, getProducts, message }) {

  return (
    <section className="page">
      <p className="small-title">DATABASE RECORDS</p>
      <h1>Product Data</h1>
      <p>{message}</p>
      <button className="button" onClick={getProducts}>
        Get Products
      </button>
      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product._id}>
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p>Category: {product.category}</p>
            <p>Price: Rs. {product.price}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default DataDisplay;