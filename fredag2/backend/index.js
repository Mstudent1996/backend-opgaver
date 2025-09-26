const express = require("express"); // Importerer express
const cors = require("cors"); // Importerer cors

const app = express(); // Starter en express app

app.use(cors()); // Tillader cors
app.use(express.json()); // Middleware der parser JSON body

// Endpoint der returnerer en hilsen
app.get("/greet", (req, res) => {
  const name = req.query.name || "Gæst";
  res.send(`Hej, ${name}!`);
});

// Starter serveren
const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});
