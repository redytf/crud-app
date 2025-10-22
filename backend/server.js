const path = require("path");
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

let users = [
  { id: 1, name: "John", email: "john@example.com" },
  { id: 2, name: "Jane", email: "jane@example.com" },
];

// CREATE
app.post("/users", (req, res) => {
  const newUser = { id: Date.now(), ...req.body };
  users.push(newUser);
  res.json(newUser);
});

// READ
app.get("/users", (req, res) => {
  res.json(users);
});

// Update user
app.put('/users/:id', (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const user = users.find(u => u.id == id);
  if (!user) {
    return res.status(404).json({ message: "User not found" });
  }
  user.name = name;
  user.email = email;
  res.json({ message: "User updated successfully" });
});

// Delete user
app.delete('/users/:id', (req, res) => {
  const { id } = req.params;
  users = users.filter(u => u.id != id);
  res.json({ message: "User deleted successfully" });
});


app.use(express.static(path.join(__dirname, "../frontend")));
app.listen(3000, () => console.log("Server running on http://localhost:3000"));
