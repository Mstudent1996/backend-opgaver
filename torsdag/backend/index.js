const express = require("express"); // Importerer express
const cors = require("cors"); // Importerer cors

const app = express(); // Starter en express app
app.use(express.json()); // Middleware der parser JSON body
app.use(cors()); // Tillader cors

// Array med beskeder
let messages = [
  { id: 1, name: "Anon", message: "Hello" },
  { id: 2, name: "Unknown", message: "Goodbye" },
];

// Velkomstbesked
app.get("/", (req, res) => {
  res.send("Welcome to the Messages API!");
});

// Hent alle beskeder
app.get("/messages", (req, res) => {
  res.json(messages);
});

// Hent besked efter id
app.get("/messages/:id", (req, res) => {
  console.log("HIT /messages/:id =", req.params.id); // Logger id'et
  const id = Number(req.params.id); // Konverterer til nummer
  const msg = messages.find((m) => m.id === id); // Finder beskeden
  if (!msg) return res.status(404).json({ error: "Message not found" }); // Tjekker om beskeden findes
  res.json(msg); // Sender beskeden som JSON
});

// Tilføj ny besked
app.post("/messages", (req, res) => {
  const { name, message } = req.body; // Henter name og message fra body
  if (!name || !message) {
    return res.status(400).json({ error: "Name og message kræves" }); // Tjekker om name og message er udfyldt
  }
  const newMessage = { id: messages.length + 1, name, message }; // Opretter ny besked
  messages.push(newMessage); // Tilføjer besked til array
  res.status(201).json(newMessage); // Sender den nye besked som JSON
});

// Starter serveren
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Serveren kører på http://localhost:${PORT}`);
});
