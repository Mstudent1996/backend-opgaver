const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

app.get("/api/data", (req, res) => {
  res.json({ name: "Elev", age: 15 });
});

const PORT = 3006;
app.listen(PORT, () => {
  console.log(`Server kører på http://localhost:${PORT}`);
});
