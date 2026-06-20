const TaskModel = require('../models/taskModel');

exports.getTaskStats = async (req, res) => {
    try {
        const stats = await TaskModel.getTaskStats(req.userId);
        res.status(200).json(stats);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching task stats' });
    }
};

exports.getAllTasks = async (req, res) => {
    try {
        const { search, page, limit, sortBy, order } = req.query;
        const result = await TaskModel.getAllTasks(req.userId, { search, page, limit, sortBy, order });
        res.status(200).json(result);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error fetching tasks' });
    }
};

exports.createTask = async (req, res) => {
    try {
        const { title, description, status } = req.body;
        
        if (!title) {
            return res.status(400).json({ message: 'Title is required' });
        }
        
        if (!description || description.length < 20) {
            return res.status(400).json({ message: 'Description must be at least 20 characters' });
        }

        const insertId = await TaskModel.createTask(req.userId, title, description, status);
        const newTask = await TaskModel.getTaskById(req.userId, insertId);
        
        res.status(201).json(newTask);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error creating task' });
    }
};

exports.updateTaskStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const { status } = req.body;

        if (!status) {
            return res.status(400).json({ message: 'Status is required' });
        }

        const affectedRows = await TaskModel.updateTaskStatus(req.userId, id, status);

        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Task not found or unauthorized' });
        }

        const updatedTask = await TaskModel.getTaskById(req.userId, id);
        res.status(200).json(updatedTask);
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error updating task' });
    }
};

exports.deleteTask = async (req, res) => {
    try {
        const { id } = req.params;
        const affectedRows = await TaskModel.deleteTask(req.userId, id);

        if (affectedRows === 0) {
            return res.status(404).json({ message: 'Task not found or unauthorized' });
        }

        res.status(200).json({ message: 'Task deleted successfully' });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Error deleting task' });
    }
};
