const router = require('express').Router();
const User = require('../dbmodels/TaskItem');

// GET ALL TASK ITEMS (for a user, optionally filter by subjectId or taskId)
router.get('/get', async (req, res) => {
    const { userId, subjectId, taskId } = req.query;
    try {
        const filter = { userId };
        if (subjectId) filter.subjectId = subjectId;
        if (taskId) filter.taskId = taskId;

        const taskItems = await User.find(filter);
        res.json(taskItems);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE TASK ITEM
router.post('/create', async (req, res) => {
    const { userId, taskId, subjectId, date, plannedMinutes, note } = req.body;
    try {
        const taskItem = await User.create({ userId, taskId, subjectId, date, plannedMinutes, note });
        res.status(201).json(taskItem);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// MODIFY TASK ITEM
router.put('/modify/:id', async (req, res) => {
    const { date, plannedMinutes, actualMinutes, completed, note } = req.body;
    try {
        const updates = { date, plannedMinutes, actualMinutes, completed, note };
        if (completed) updates.completedAt = new Date();

        const taskItem = await User.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!taskItem) return res.status(404).json({ message: 'Task item not found' });
        res.json(taskItem);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// DELETE TASK ITEM
router.delete('/delete/:id', async (req, res) => {
    try {const taskItem = await User.findByIdAndDelete(req.params.id);
        if (!taskItem) return res.status(404).json({ message: 'Task item not found' });
        res.json({ message: 'Task item deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;