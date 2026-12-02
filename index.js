
import express from "express";

const app = express();
app.use(express.json());

let autoReplyEnabled = false;

const CONTROL_TOKEN = process.env.CONTROL_TOKEN;

app.get("/", (req, res) => {
  res.send("Telegram AutoReply server is running");
});

app.post("/control", (req, res) => {
  const token = req.headers.authorization;

  if (!CONTROL_TOKEN || token !== `Bearer ${CONTROL_TOKEN}`) {
    return res.status(401).json({ error: "Unauthorized" });
  }

  const { action } = req.body;

  if (action === "on") {
    autoReplyEnabled = true;
  } else if (action === "off") {
    autoReplyEnabled = false;
  } else if (action === "status") {
    return res.json({ enabled: autoReplyEnabled });
  } else {
    return res.status(400).json({ error: "Unknown action" });
  }

  res.json({ enabled: autoReplyEnabled });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
