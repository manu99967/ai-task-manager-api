const express = require("express");
const app = express();

app.use(express.json());

// In-memory task storage
let tasks = [
  { id: 1, title: "Learn Express.js", completed: false },
  { id: 2, title: "Build API", completed: true }
];

app.get("/", (req, res) => {
  res.json({ message: "AI Task Manager API working" });
});

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  const { title } = req.body;
  const newTask = {
    id: tasks.length + 1,
    title: title || "New Task",
    completed: false
  };
  tasks.push(newTask);
  res.json(newTask);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});