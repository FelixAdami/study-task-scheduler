const router = require('express').Router();
const Task = require('../dbmodels/Task');

// GET ALL TASKS (for a user, optionally filter by subjectId)
router.get('/get', async (req, res) => {
    const { userId, subjectId } = req.query;
    try {
        const filter = { userId };
        if (subjectId) filter.subjectId = subjectId;

        const tasks = await Task.find(filter);
        res.json(tasks);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE TASK
router.post('/create', async (req, res) => {
    const { userId, subjectId, title, description, images, dueDate, priority } = req.body;
    try {
        const task = await Task.create({ userId, subjectId, title, description, images, dueDate, priority });
        res.status(201).json(task);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// MODIFY TASK
router.put('/modify/:id', async (req, res) => {
    const { title, description, images, dueDate, priority, completed } = req.body;
    try {
        const updates = { title, description, images, dueDate, priority, completed };
        if (completed) updates.completedAt = new Date();

        const task = await Task.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!task) return res.status(404).json({ message: 'Task not found' });
        res.json(task);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// DELETE TASK
router.delete('/delete/:id', async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        if (!task) return res.status(404).json({ message: 'Task not found' });
        else{
            await mongoose.model('TaskItem').deleteMany({ taskId: task._id });
            res.json({ message: 'Task deleted' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;