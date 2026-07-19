const db =require("../configs/db");

// get topics
async function getAllTopics() {
    const[rows] = await db.query("SELECT * FROM topics");
    return rows;
}
// get single topic
async function getTopic(id) {
    const topic = await db.query("SELECT * FROM topics WHERE topic_id = ?",[id])
    return topic[0];
}
async function createTopic(topic) {
    const {course_id,title,content,code_example} = topic;
    const [result]= await db.query(
        `
        INSERT INTO topics (course_id,title,content,code_example)
        VALUES(?,?,?,?)
        `,
        [course_id,title,content,code_example]
    );
    return result;
}
// Update Topic
async function updateTopic(id,topic) {
    const {title,content,code_example} = topic;
    const [result] = await db.query(`
        UPDATE topics SET title=?,content=?,code_example=?
        WHERE topic_id =?
        `,
        [title,content,code_example,id] 
    );
    return result;
}
// Delete Topic
async function deleteTopic(id) {
    const [result] = await db.query("DELETE FROM topics WHERE topic_id =?",[id])
    return result;
}

module.exports={
    getAllTopics,
    getTopic,
    createTopic,
    updateTopic,
    deleteTopic
}