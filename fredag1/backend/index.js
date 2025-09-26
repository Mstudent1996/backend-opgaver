const express = require("express"); // Importerer express
const cors = require("cors"); // Importerer cors

const app = express(); // Starter en express app

app.use(cors()); // Tillader cors
app.use(express.json()); // Middleware til at parse JSON body

let messages = []; // Array til at gemme beskeder

// Endpoint til at hente beskeder
app.get("/guestbook", (req, res) => {
    res.json(messages);
})

// Endpoint til at tilføje en besked
app.post("/guestbook", (req, res) => {
    const { name, message } = req.body; // Henter name og message fra body
    if (!name || !message) {
        return res.status(400).json({ error: "Navn og besked kræves" }); // Tjekker om name og message er udfyldt
    } 
    messages.push ({ name, message }); // Tilføjer besked til array
    res.status(201).json({ success: true }); // Sender succes respons
})

// Starter serveren
const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server kører på http://localhost:${PORT}`);
})
