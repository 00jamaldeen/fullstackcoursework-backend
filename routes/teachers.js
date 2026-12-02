import express from 'express';
import { ObjectId } from 'mongodb';
import { getDB } from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const teachers = await getDB().collection('teachers')
            .find()
            .toArray();

        res.json(teachers);

    } catch (error) {
        res.status(500).json({ message: 'Unable to retrieve teachers' });
    }
});


router.get('/:id/lessons', async (req, res) => {
    try {
        const lessons = await getDB().collection('lessons')
            .find({ teacherId: new ObjectId(req.params.id) })
            .toArray();

        res.json(lessons);

    } catch (error) {
        res.status(400).json({ message: 'Invalid teacher ID' });
    }
});


export default router;