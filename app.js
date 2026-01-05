const express = require("express");
const app = express();

app.get("/", (req, res) => {
  res.send("Source controlled Docker build - program_devops_4");
});

app.get("/health", (req, res) => {
  res.json({ status: "UP" });
});

const PORT = 5000;

app.listen(PORT, "0.0.0.0", () => {
  console.log(`Server running on port ${PORT}`);
});
