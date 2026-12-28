import { useEffect, useState } from "react";
import { Link, Routes, Route } from "react-router-dom";
import api from "./api/axiosInstance";

import Home from "./pages/Home";
import About from "./pages/About";
import Shop from "./pages/Shop";
import DataDisplay from "./pages/DataDisplay";
import Contact from "./pages/Contact";

function App() {
  const [products, setProducts] = useState([]);
  const [message, setMessage] = useState("");

  const getProducts = async () => {
    try {
      const response = await api.get("/products");
      setProducts(response.data);
      setMessage("Products loaded successfully.");
    } catch (error) {
      setMessage("Could not connect to backend.");
    }
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div>
      <header className="header">
        <Link to="/" className="logo">OUTFITTERS</Link>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/about">About Us</Link>
          <Link to="/shop">Shop</Link>
          <Link to="/data">Data Display</Link>
          <Link to="/contact">Contact Us</Link>
        </nav>
      </header>
      <Routes>
        <Route path="/" element={<Home products={products} />} />
        <Route path="/about" element={<About />} />
        <Route path="/shop" element={<Shop products={products} />} />
        <Route path="/data" element={
          <DataDisplay
            products={products}
            getProducts={getProducts}
            message={message}
          />
        } />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <footer className="footer">
        <p>© 2026 Outfitters Store. Academic Project by Moeez Ahmed.</p>
      </footer>
    </div>
  );
}

export default App;