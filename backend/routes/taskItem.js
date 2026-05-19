const router = require('express').Router();
const TsItem = require('../dbmodels/TaskItem');

// GET ALL TASK ITEMS (for a user, optionally filter by subjectId or taskId)
router.get('/get', async (req, res) => {
    // const userId = req.session.userId;
    //   if (!userId)
    //      return res.status(401).json({ message: 'Not logged in' });
    const {userId, subjectId, taskId } = req.query;
    try {
        // console.log("request came through"); 
        // const taskItems = await TsItem.find({userId: '6a08c89ec9e338a99f3d34cc'}); //69ff3502e70f1ad3a6931abd
        // console.log(taskItems); 
        const filter = {userId};
        if (subjectId) filter.subjectId = subjectId;
        if (taskId) filter.taskId = taskId;
        console.log('req.query:', req.query);
        console.log('filter:', filter);

        const taskItems = await TsItem.find(filter)
        // load color and subjectname from subject
        .populate('subjectId', 'name color');
        console.log('taskItems:', taskItems);
        res.json(taskItems);
    } catch (err) {
        
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE TASK ITEM
router.post('/create', async (req, res) => {
    const userId = req.session.userId;
    const {taskId, subjectId, date, plannedMinutes, note } = req.body;
    try {
        const taskItem = await TsItem.create({ userId, taskId, subjectId, date, plannedMinutes, note });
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

        const taskItem = await TsItem.findByIdAndUpdate(req.params.id, updates, { new: true });
        if (!taskItem) return res.status(404).json({ message: 'Task item not found' });
        res.json(taskItem);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// DELETE TASK ITEM
router.delete('/delete/:id', async (req, res) => {
    try {const taskItem = await TsItem.findByIdAndDelete(req.params.id);
        if (!taskItem) return res.status(404).json({ message: 'Task item not found' });
        res.json({ message: 'Task item deleted' });
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;