const router = require('express').Router();
const Subject = require('../dbmodels/Subject');

// GET ALL SUBJECTS (for a user)
router.get('/get', async (req, res) => {
    const { userId } = req.query;

    try {
        const subjects = await Subject.find({ userId });
        res.json(subjects);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// CREATE SUBJECT
router.post('/create', async (req, res) => {
    const { userId, name, description, image, color } = req.body;

    try {
        const subject = await Subject.create({ userId, name, description, image, color });
        res.status(201).json(subject);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// MODIFY SUBJECT
router.put('/modify/:id', async (req, res) => {
    const { name, description, image, color } = req.body;

    try {
        const subject = await Subject.findByIdAndUpdate(
            req.params.id,
            { name, description, image, color },
            { new: true }
        );

        if (!subject) return res.status(404).json({ message: 'Subject not found' });
        else{
            await mongoose.model('Task').deleteMany({ subjectId: subject._id });
            await mongoose.model('TaskItem').deleteMany({ subjectId: subject._id });
        }

        res.json(subject);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

// DELETE SUBJECT
router.delete('/delete/:id', async (req, res) => {
    try {
        const subject = await Subject.findByIdAndDelete(req.params.id);

        if (!subject) 
            return res.status(404).json({ message: 'Subject not found' });
        else{
            await mongoose.model('Task').deleteMany({ userId: user._id });
            await mongoose.model('TaskItem').deleteMany({ userId: user._id });
            res.json({ message: 'Subject deleted' });
        }
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});

module.exports = router;