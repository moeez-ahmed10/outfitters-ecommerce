const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./db");
const Product = require("./models/Product");
const Contact = require("./models/Contact");

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/products", async (req, res) => {
  const products = await Product.find();
  res.json(products);
});

app.post("/api/contact", async (req, res) => {
  const newContact = new Contact(req.body);
  await newContact.save();
  res.json({ message: "Message sent successfully" });
});

connectDB();

app.listen(process.env.PORT || 3000, () => {
  console.log("Backend running at http://localhost:3000");
});