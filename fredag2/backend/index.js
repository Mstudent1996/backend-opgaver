const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/greet", (req, res) => {
  const name = req.query.name || "Gæst";
  res.send(`Hej, ${name}!`);
});

const PORT = 3002;
app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});
