const express = require("express");
const cors = require("cors");
const { sessions, botResponse } = require("./mockData");

const app = express();
app.use(cors());
app.use(express.json());

// Return session list
app.get("/sessions", (req, res) => {
  res.json(sessions);
});

// Return messages for a session
app.get("/sessions/:id/messages", (req, res) => {
  const id = Number(req.params.id);
  const s = sessions.find(x => x.id === id);
  if (!s) return res.status(404).json({ error: "Session not found" });
  res.json(s.messages);
});

// Chat endpoint
app.post("/chat", (req, res) => {
  const { sessionId = 1, message } = req.body;
  if (typeof message !== "string") {
    return res.status(400).json({ error: "message is required" });
  }

  const bot = botResponse(message);

  const s = sessions.find(x => x.id === Number(sessionId));
  if (s) {
    const userMsg = { id: Date.now(), role: "user", text: message };
    const botMsg = { id: Date.now() + 1, role: "bot", text: bot.answer, structured: bot.table };
    s.messages.push(userMsg);
    s.messages.push(botMsg);
  }

  res.json(bot);
});

// Production does NOT serve frontend (Render backend only)
app.get("/", (req, res) => {
  res.send("Backend is running successfully on Render!");
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
