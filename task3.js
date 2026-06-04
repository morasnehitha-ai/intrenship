const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Initial data
let users = [
  {
    id: 1,
    name: "Snehitha",
    email: "snehitha@gmail.com"
  }
];


// ✅ GET all users
app.get("/users", (req, res) => {
  res.json(users);
});


// ✅ GET user by ID
app.get("/users/:id", (req, res) => {
  const user = users.find(
    u => u.id === parseInt(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  res.json(user);
});


// ✅ POST (Add user)
app.post("/users", (req, res) => {
  const newUser = {
    id: users.length + 1,
    name: req.body.name,
    email: req.body.email
  };

  users.push(newUser);

  res.status(201).json({
    message: "User added successfully",
    user: newUser
  });
});


// ✅ PUT (Update user)
app.put("/users/:id", (req, res) => {
  const user = users.find(
    u => u.id === parseInt(req.params.id)
  );

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

  user.name = req.body.name;
  user.email = req.body.email;

  res.json({
    message: "User updated successfully",
    user
  });
});


// ✅ DELETE user
app.delete("/users/:id", (req, res) => {
  users = users.filter(
    u => u.id !== parseInt(req.params.id)
  );

  res.json({
    message: "User deleted successfully"
  });
});


// ✅ Server start
app.listen(5000, () => {
  console.log("Server running on port 5000");
});