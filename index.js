require("dotenv").config();

// Test database connection
// (To test connection uncomment the code in file configs/testConnection.js test connection import and call in index.js)
// const testConnection = require("./configs/testConnection");

const express = require("express");
const cors = require("cors");
const errorHandler = require("./middleware/errorHandler");

const courseRoute = require("./routes/course.routes");
const topicsRoute = require("./routes/topic.routes");
const feedbacksRoute = require("./routes/feedback.routes");

const app = express();

app.use(express.json());
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    project: "EZLearn Backend API",
    description: "RESTful API built with Node.js, Express.js, and MySQL using MVC Architecture.",
    version: "1.0.0",
    author: "Syed Junaid Ali",
    endpoints: {
      courses: {
        list: "GET /api/courses",
        single: "GET /api/courses/:id"
      },
      topics: {
        list: "GET /api/topics",
        single: "GET /api/topics/:id"
      },
      feedback: {
        list: "GET /api/feedback",
        create: "POST /api/feedback"
      }
    }
  });
});

// ALL Routes
app.use("/api/courses", courseRoute);
app.use("/api/topics", topicsRoute);
app.use("/api/feedbacks", feedbacksRoute);

// Test connection
// testConnection();

// error Handler
// app.use(errorHandler);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server is running on port :${PORT}`);
});
