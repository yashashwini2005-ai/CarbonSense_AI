import express from "express";
import cors from "cors";

const app = express();

// Allow only your frontend to access API
// In Railway, set FRONTEND_URL in Environment Variables
const FRONTEND_URL = process.env.FRONTEND_URL || "*";

app.use(cors({ origin: FRONTEND_URL }));
app.use(express.json());

// Test route
app.get("/", (req, res) => {
  res.send("Backend is running");
});

// Audit route (NO Gemini)
app.post("/api/audit", (req, res) => {
  console.log("✅ /api/audit HIT");
  console.log("BODY:", req.body);

  res.json({
    summary: "Backend connectivity test successful",
    transactions: [],
    recommendations: ["This is a test response"],
    markdownReport: "Frontend ↔ Backend connection works",
    totalAmount: 0,
    totalCo2e: 0,
  });
});

// Use Railway's PORT environment variable
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ Backend running on port ${PORT}`);
});
