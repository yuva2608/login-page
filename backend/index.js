import express from "express";
import cors from "cors";

const app = express();
const allowedOrigins = (process.env.FRONTEND_URL || "http://localhost:5173")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

// mock user
const user = { name: "Yuvaraj", email: "yuvaraj@gmail.com", password: "yuva124" };

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body;

  if (email === user.email && password === user.password) {
    res.json({
      message: "Login successful!",
      user: { name: user.name, email: user.email },
    });
  } else {
    res.status(401).json({ message: "Email or password is incorrect." });
  }
});

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));
