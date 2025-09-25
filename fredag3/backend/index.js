const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let products = [
  { id: 1, navn: "Product A", pris: 100 },
  { id: 2, navn: "Product B", pris: 200 },
];

app.get("/products/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const product = products.find((p) => p.id === id);
  if (!product) return res.status(404).json({ error: "Produkt ikke fundet" });
  res.json(product);
});

const PORT = 3003;
app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});
