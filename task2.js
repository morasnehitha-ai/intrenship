const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
  {
    id: 1,
    name: "Snehitha",
    email: "snehitha@gmail.com"
  }
];

// Get all users
app.get("/users", (req, res) => {
  res.json(users);
});

// server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});