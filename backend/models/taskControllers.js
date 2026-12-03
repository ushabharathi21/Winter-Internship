const Task = require('../models/Task');

const createTask = async (req, res) => {
    try {
        const { title, description, priority } = req.body;

        const task = await Task.create({
            title,
            description,
            priority
        });

        res.status(201).json({
            msg: "task created",
            data: task
        });

    } catch (error) {
        res.status(500).json({ msg: error.message });
    }
};

module.exports = { createTask };