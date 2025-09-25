const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());

let count = 0;

app.get("/counter", (req, res) => {
  count++;
  res.json({ count });
});

const PORT = 3004;
app.listen(PORT, () => {
    console.log(`Server kører på http://localhost:${PORT}`);
});