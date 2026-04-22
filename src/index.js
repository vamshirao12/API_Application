const express = require("express");
require("dotenv").config();

const app = express();
 const userRoutes = require("./routes/userRoutes");

 app.use(express.json());

app.get("/", (req, res) => {
  res.send("🚀 API Launchpad is running...");
});

app.get("/api/status", (req, res) => {
  res.json({
    status: "success",
    message: "API is live and working"
  });
});

app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
