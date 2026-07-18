require("dotenv").config();

const testConnection = require("./configs/testConnection");
const express = require("express");
const cors =  require("cors");


const courseRoute = require("./routes/course.routes");
const topicsRoute = require("./routes/topic.routes");

const app = express();

app.use(express.json())
app.get("/",(req,res)=>{
    res.status(200).json({
        success: true,
        message:"Welcomme to EZLearn Database API",
    });
});
// Courses Routes 
app.use("/api/courses",courseRoute);
// Topiccs
app.use("/api/topics",topicsRoute);

testConnection();
const PORT = process.env.PORT || 3000;
app.listen(PORT ,()=>{
    console.log(`Server is running on port ${PORT}`);
})
