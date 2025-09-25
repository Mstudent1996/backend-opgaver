const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

let messages = [
  { id: 1, name: "Anon", message: "Hello" },
  { id: 2, name: "Unknown", message: "Goodbye" },
];

app.get("/", (req, res) => {
  res.send("Welcome to the Messages API!");
});

app.get("/messages", (req, res) => {
  res.json(messages);
});

app.get("/messages/:id", (req, res) => {
  console.log("HIT /messages/:id =", req.params.id);
  const id = Number(req.params.id);
  const msg = messages.find((m) => m.id === id);
  if (!msg) return res.status(404).json({ error: "Message not found" });
  res.json(msg);
});


app.post("/messages", (req, res) => {
  const { name, message } = req.body;
  if (!name || !message) {
    return res.status(400).json({ error: "Name og message kræves" });
  }
  const newMessage = { id: messages.length + 1, name, message };
  messages.push(newMessage);
  res.status(201).json(newMessage);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveren kører på http://localhost:${PORT}`);
});
