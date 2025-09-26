const express = require("express"); // Importerer express
const cors = require("cors");  // Importerer cors

const app = express(); // Starter en express app
app.use(express.json()); // Middleware der parser JSON body
app.use(cors());  // Tillader cors

// Array med produkter
let products = [
  { id: 1, name: "Produkt A", price: 50 },
  { id: 2, name: "Produkt B", price: 100 },
  { id: 3, name: "Produkt C", price: 120 },
  { id: 4, name: "Produkt D", price: 200 },
];

// Endpoint der returnerer produkter under en given pris
app.get("/products/filter", (req, res) => {
  const maxPrice = parseInt(req.query.maxPrice) || 1000; // Standard til 1000 hvis ikke angivet
  const filtered = products.filter((p) => p.price <= maxPrice); // Filtrerer produkter
  res.json(filtered);  // Sender filtrerede produkter som JSON
});

// Starter serveren
const PORT = 3005;
app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});
