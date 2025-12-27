require("dotenv").config();
console.log("DEEPL KEY:", process.env.DEEPL_API_KEY);

const express = require("express");
const cors = require("cors");



const app = express();
app.use(cors());
app.use(express.json());
app.post("/api/translate", async (req, res) => {
    const { text, targetLang } = req.body;
  
    try {
      const params = new URLSearchParams();
      params.append("auth_key", process.env.DEEPL_API_KEY);
      params.append("text", text);
      params.append("target_lang", targetLang);
  
      const response = await fetch("https://api-free.deepl.com/v2/translate", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded"
        },
        body: params
      });
  
      const data = await response.json();
      res.json(data);
  
    } catch (error) {
      console.error("DeepL error:", error);
      res.status(500).json({ error: "Translation failed" });
    }
  });
  const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
  
