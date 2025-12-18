# AI Task Manager API Toolkit

## Title & Objective
This toolkit provides a comprehensive guide for building a minimal AI Task Manager API using Express.js. The objective is to create a working REST API that can manage tasks and serve as a foundation for AI integration.

## Tech Overview
- **Runtime**: Node.js
- **Framework**: Express.js 4.18.2
- **Data Storage**: In-memory arrays (for simplicity)
- **API Format**: JSON REST API
- **Architecture**: Simple MVC pattern

## System Requirements
- Node.js (version 14 or higher)
- npm (Node Package Manager)
- Text editor or IDE
- Terminal/Command prompt

## Install & Setup Steps
1. **Initialize project**:
   ```bash
   mkdir ai-task-manager-api
   cd ai-task-manager-api
   ```

2. **Install dependencies**:
   ```bash
   npm install express
   ```

3. **Create main file** (index.js):
   ```javascript
   const express = require("express");
   const app = express();
   
   app.get("/", (req, res) => {
     res.json({ message: "AI Task Manager API working" });
   });
   
   app.listen(3000, () => {
     console.log("Server running on port 3000");
   });
   ```

4. **Run the server**:
   ```bash
   node index.js
   ```

## Minimal Example
```javascript
const express = require("express");
const app = express();

app.use(express.json());

let tasks = [
  { id: 1, title: "Learn Express.js", completed: false }
];

app.get("/tasks", (req, res) => {
  res.json(tasks);
});

app.post("/tasks", (req, res) => {
  const newTask = {
    id: tasks.length + 1,
    title: req.body.title,
    completed: false
  };
  tasks.push(newTask);
  res.json(newTask);
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
```

## AI Prompt Journal

### Prompt 1: "Explain Express.js middleware and routing for beginners"
- **Where used**: ai.moringaschool.com
- **Problem solved**: Understanding how Express handles HTTP requests and middleware flow
- **Evaluation**: Very helpful - clarified the request-response cycle and how middleware functions work in sequence

### Prompt 2: "Show me how to create a simple REST API with Express.js for task management"
- **Where used**: ai.moringaschool.com  
- **Problem solved**: Needed structure for CRUD operations and JSON handling
- **Evaluation**: Excellent - provided clear examples of GET/POST endpoints and JSON middleware usage

### Prompt 3: "What are common Express.js errors and how to debug them?"
- **Where used**: ai.moringaschool.com
- **Problem solved**: Preparing for potential runtime issues and debugging strategies
- **Evaluation**: Helpful - learned about common pitfalls like missing middleware and port conflicts

## Common Errors & Fixes

### Error 1: "Cannot GET /"
**Problem**: Server starts but returns 404 for all routes
**Cause**: Missing route handlers or incorrect route definitions
**Fix**: 
```javascript
// Add this route handler
app.get("/", (req, res) => {
  res.json({ message: "Server is working" });
});
```

### Error 2: "Port 3000 is already in use"
**Problem**: Cannot start server due to port conflict
**Cause**: Another process is using port 3000
**Fix**: 
```javascript
// Use environment variable or different port
const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
```

### Error 3: "Cannot read property 'title' of undefined"
**Problem**: POST requests fail when accessing req.body
**Cause**: Missing JSON middleware
**Fix**:
```javascript
// Add this before route definitions
app.use(express.json());
```

## References
- [Express.js Official Documentation](https://expressjs.com/)
- [Node.js Documentation](https://nodejs.org/docs/)
- [REST API Best Practices](https://restfulapi.net/)
- [MDN HTTP Methods](https://developer.mozilla.org/en-US/docs/Web/HTTP/Methods)