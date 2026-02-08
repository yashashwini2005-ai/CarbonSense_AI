import express from "express";
import cors from "cors";

const app = express();

app.use(cors());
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

app.listen(3001, () => {
  console.log("✅ Backend running on port 3001");
});
