const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Hello World endpoint
app.get("/", (req, res) => {
  res.json({ message: "Hello World" });
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
