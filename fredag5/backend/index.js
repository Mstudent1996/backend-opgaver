const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

let products = [
  { id: 1, name: "Produkt A", price: 50 },
  { id: 2, name: "Produkt B", price: 100 },
  { id: 3, name: "Produkt C", price: 120 },
  { id: 4, name: "Produkt D", price: 200 },
];

app.get("/products/filter", (req, res) => {
  const maxPrice = parseInt(req.query.maxPrice) || 1000;
  const filtered = products.filter((p) => p.price <= maxPrice);
  res.json(filtered);
});

const PORT = 3005;
app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});
