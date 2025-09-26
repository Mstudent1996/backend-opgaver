const express = require("express"); // Importerer express
const cors = require("cors"); // Importerer cors

const app = express(); // Starter en express app

app.use(cors()); // Tillader cors
app.use(express.json()); // Middleware der parser JSON body

// Array med produkter
let products = [
  { id: 1, navn: "Product A", pris: 100 },
  { id: 2, navn: "Product B", pris: 200 },
];

// Endpoint der returnerer alle produkter
app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id); // Henter id fra URL
  const product = products.find((p) => p.id === id);  // Finder produktet
  if (!product) return res.status(404).json({ error: "Produkt ikke fundet" }); // Tjekker om produktet findes
  res.json(product); // Sender produktet som JSON
});

// Starter serveren
const PORT = 3003;
app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});
