import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());
app.use(express.json());

app.post("/api/send-segment", async (req, res) => {
  const response = await fetch(
    "https://webhook.site/4dd2d74d-e3d6-44f8-9aaf-ef57a0bf1032",
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(req.body),
    }
  );
  const text = await response.text();
  res.send(text);
});

app.listen(5000, () => console.log("Proxy running on port 5000"));
