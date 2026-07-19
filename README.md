🚀 EZLearn Database Backend API

RESTful Backend API for the EZLearn Learning Platform
Developed as Project 3 during the DecodeLabs Full Stack Internship.

📖 Overview

EZLearn Backend API is a RESTful web service built with Node.js, Express.js, and MySQL following the MVC (Model-View-Controller) architecture.

The API provides complete CRUD operations for managing learning courses, course topics, and user feedback while demonstrating backend fundamentals such as routing, controllers, models, database integration, and environment configuration.

✨ Features
📚 Courses Management (CRUD)
📝 Topics Management (CRUD)
💬 Feedback Management
🗄️ MySQL Database Integration
🏗️ MVC Architecture
🔗 RESTful API Design
🌐 Environment Variable Configuration
⚡ Express.js Server
📦 Modular Folder Structure
✅ Proper HTTP Status Codes
🛡️ Input Validation
📄 JSON API Responses
🛠️ Tech Stack
Technology	Purpose
Node.js	JavaScript Runtime
Express.js	Backend Framework
MySQL	Relational Database
mysql2	Database Driver
dotenv	Environment Variables
CORS	Cross-Origin Resource Sharing
Nodemon	Development Server
📁 Project Structure
Task-3-Syed-Junaid-Ali
│
├── configs
│   └── db.js
│
├── controllers
│   ├── course.controller.js
│   ├── topic.controller.js
│   └── feedback.controller.js
│
├── database
│   └── ezlearn_db.sql
│
├── middleware
│   └── validateRequest.js
│
├── models
│   ├── course.model.js
│   ├── topic.model.js
│   └── feedback.model.js
│
├── routes
│   ├── course.routes.js
│   ├── topic.routes.js
│   └── feedback.routes.js
│
├── .env.example
├── .gitignore
├── index.js
├── package.json
└── README.md
⚙️ Installation
Clone the repository
git clone https://github.com/junaidali44/Task-3-Syed-Junaid-Ali.git
Navigate to the project
cd Task-3-Syed-Junaid-Ali
Install dependencies
npm install
Configure Environment Variables

Create a .env file using .env.example.

PORT=3000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=ezlearn_db
Import Database

Import the SQL file located inside:

/database/ezlearn_db.sql

using phpMyAdmin or any MySQL client.

Run the project

Development Mode

npm run dev

Production Mode

npm start
🌐 API Endpoints
Courses
Method	Endpoint	Description
GET	/api/courses	Get all courses
GET	/api/courses/:id	Get a single course
POST	/api/courses	Create a course
PUT	/api/courses/:id	Update a course
DELETE	/api/courses/:id	Delete a course
Topics
Method	Endpoint	Description
GET	/api/topics	Get all topics
GET	/api/topics/:id	Get a single topic
POST	/api/topics	Create a topic
PUT	/api/topics/:id	Update a topic
DELETE	/api/topics/:id	Delete a topic
Feedback
Method	Endpoint	Description
GET	/api/feedback	Get all feedback
POST	/api/feedback	Submit feedback
DELETE	/api/feedback/:id	Delete feedback
📬 Sample Response
{
  "success": true,
  "message": "Course created successfully.",
  "courseId": 5
}
🏛️ Architecture

This project follows the MVC (Model-View-Controller) architecture.

Routes handle API endpoints.
Controllers process requests and responses.
Models communicate with the MySQL database.
Database stores application data.
Client
   │
   ▼
Routes
   │
   ▼
Controllers
   │
   ▼
Models
   │
   ▼
MySQL Database
🚀 Future Improvements
JWT Authentication
User Registration & Login
Role-Based Authorization
Password Hashing with bcrypt
Pagination & Filtering
Search API
API Documentation using Swagger
Frontend Integration with EZLearn
Deployment on Render/Railway
📌 Learning Outcomes

Through this project, I gained practical experience with:

Express.js
REST API Development
MVC Architecture
CRUD Operations
MySQL Database Integration
Environment Variables
Backend Project Structure
API Testing using Thunder Client
👨‍💻 Author

Syed Junaid Ali

Full Stack Developer Intern

DecodeLabs Internship – Project 3

📄 License

This project was developed for educational purposes as part of the DecodeLabs Full Stack Internship Program.
