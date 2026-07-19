const express = require("express");
const router = express.Router();

const topicsController = require("../controllers/topic.controller");

router.get("/",topicsController.getTopics);
router.get("/:id",topicsController.getTopic);
router.post("/",topicsController.createTopic);
router.put("/:id",topicsController.updateTopic);
router.delete("/:id",topicsController.deleteTopic);

module.exports = router;