const db = require("../configs/db");

// Get Courses
async function getAllCourses() {
  const [row] = await db.query("SELECT * FROM courses");
  return row;
}
// Get Course by id
async function getCourseById(id) {
  const [rows] = await db.query(`SELECT * FROM courses WHERE course_id =?`, [
    id,
  ]);
  return rows[0];
}
// Add Course
async function createCourse(course) {
  const { name, description, icon, color } = course;
  const [result] = await db.query(
    `
    INSERT INTO courses 
    (name,description,icon,color)
     VALUES(?,?,?,?)
     `,
    [name, description, icon, color],
  );
  return result;
}
// update course
async function updateCourse(id, course) {
  const { name, description, icon, color } = course;
  const [result] = await db.query(
    `
        UPDATE courses 
        SET name = ?, description = ? , icon = ? ,color = ? 
        WHERE course_id=?
        `,
        [name, description, icon, color, id]
  );
  return result;
}
// Delete course
async function deleteCourse(id) {
    const [result]= await db.query("DELETE FROM courses WHERE course_id =?",[id]);
    return result;
}


module.exports = {
  getAllCourses,
  getCourseById,
  createCourse,
  updateCourse,
  deleteCourse
};
