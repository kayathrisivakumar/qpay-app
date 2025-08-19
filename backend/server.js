import express from "express";
import cors from "cors";
import axios from "axios";
import https from "https";

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Create an httpsAgent that ignores SSL certificate issues
const httpsAgent = new https.Agent({
  rejectUnauthorized: false,
});

app.get("/api/transactions", async (req, res) => {
  try {
    const { page = 0, itemsPerPage = 10 } = req.query;

    const response = await axios.get(
      "https://64.227.189.27/wallet/api/v1/transaction_history?service_id=111&page=0",
      {
        params: { service_id: 111, page },
        headers: {
          Authorization:
            "Bearer eyJhbGciOiJIUzI1NiJ9.eyJ1c2VyX2lkIjoiMjgyMDUiLCJtb2JpbGUiOiI3MzU4MjIxMzU0IiwiYXBwX2lkIjoiNjAiLCJtaWQiOiIzNDgiLCJ0b2tlbiI6IjZjZjFhMzNhZDJkOGQyNjFkMWYwNDBiMWIwZGViMjc1IiwiZ3JvdXBJZCI6IjIxMDYxIiwiaXNzIjoiMjgyMDUifQ.ADopz72M1Z-eKpFXJd04RZvLxXHyJ8fFaT4HnzxxQCk",
        },
        httpsAgent, // use the custom agent here
      }
    );

    res.json(response.data);
  } catch (error) {
    console.error("Backend API error:", error.message);
    res.status(500).json({ error: "Failed to fetch transactions" });
  }
});

app.listen(PORT, () => {
  console.log(`✅ Backend running on http://localhost:${PORT}`);
});
