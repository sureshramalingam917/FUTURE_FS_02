const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// temporary in-memory storage
let leads = [];

// test route
app.get("/", (req, res) => {
  res.send("Backend Working");
});

// get leads
app.get("/leads", (req, res) => {
  res.json(leads);
});

// add lead
app.post("/leads", (req, res) => {
  const lead = req.body;
  leads.push(lead);
  res.json(lead);
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});