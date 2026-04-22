const functions = require("firebase-functions");
const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors({ origin: true }));
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Kazilink API is running 🚀");
});

app.post("/pay", (req, res) => {
  const { phone, amount } = req.body;

  if (!phone || !amount) {
    return res.status(400).send("Missing data");
  }

  res.send({
    success: true,
    message: "Payment request simulated"
  });
});

exports.api = functions.https.onRequest(app);
