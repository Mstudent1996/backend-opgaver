const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let messages = [];

app.get("/guestbook", (req, res) => {
    res.json(messages);
})

app.post("/guestbook", (req, res) => {
    const { name, message } = req.body;
    if (!name || !message) {
        return res.status(400).json({ error: "Navn og besked kræves" });
    } 
    messages.push ({ name, message });
    res.status(201).json({ success: true });
})

const PORT = 3001;
app.listen(PORT, () => {
    console.log(`Server kører på http://localhost:${PORT}`);
})
