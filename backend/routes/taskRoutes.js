const express = require("express");
const router = express.Router();
const { createTask } = require("../models/taskControllers");

router.post("/tasks", createTask);
module.exports = router;