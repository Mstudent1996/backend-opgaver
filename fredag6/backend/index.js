const express = require("express"); // Importerer express
const cors = require("cors");  // Importerer cors

const app = express(); // Starter en express app
app.use(express.json()); // Middleware der parser JSON body
app.use(cors()); // Tillader cors

// Simpel API der returnerer data
app.get("/api/data", (req, res) => {
  res.json({ name: "Elev", age: 15 }); // Sender data som JSON
});

// Starter serveren
const PORT = 3006;
app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});
