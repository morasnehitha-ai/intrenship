const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

let users = [
  {
    id: 1,
    name: "Snehitha",
    email: "morasnehitha@gmail.com"
  }
];

// Get all users

// Get user by id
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

// Add user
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

// Update user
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

// Delete user
app.delete("/users/:id", (req, res) => {
  users = users.filter(
    u => u.id !== parseInt(req.params.id)
  );

  res.json({
    message: "User deleted successfully"
  });
});
app.listen(3000, function () {
    console.log("Server running on port 3000");
  });