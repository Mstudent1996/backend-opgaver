const express = require('express'); // Importerer express
const cors = require('cors'); // Importerer cors

const app = express(); // Starter en express app
app.use(cors()); // Tillader cors
app.use(express.json()); // Middleware der parser JSON body

// Simpel tæller
let count = 0;

// Endpoint der returnerer tælleren
app.get("/counter", (req, res) => {
  count++;
  res.json({ count }); // Sender tælleren som JSON
});

// Starter serveren
const PORT = 3004;
app.listen(PORT, () => {
    console.log(`Server kører på http://localhost:${PORT}`);
});