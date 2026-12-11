import express from "express";

const PORT = process.env.PORT || 8080;

const app = express();

app.get("/", (req, res) => {
  res.json({
    "msg": "this is from the server. UPDATED"
  });
})

app.listen(PORT, () => {
  console.log("the server is running now...");
})