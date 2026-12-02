import express from 'express';
import { ObjectId } from 'mongodb';
import { getDB } from '../config/db.js';

const router = express.Router();

// GET all lessons
router.get('/', async (req, res) => {
    try {
        const db = getDB();

        const lessons = await db.collection('lessons')
            .find()
            .sort({ lessonNumber: 1 })
            .toArray();

        res.status(200).json(lessons);

    } catch (error) {
        console.error('Error retrieving lessons:', error);

        res.status(500).json({
            message: 'Unable to retrieve lessons'
        });
    }
});

router.put('/:id', async (req, res) => {
    try {
        const result = await getDB().collection('lessons').updateOne(
            { _id: new ObjectId(req.params.id) },
            { $set: req.body }
        );

        if (result.matchedCount === 0) {
            return res.status(404).json({ message: 'Lesson not found' });
        }

        res.json({ message: 'Lesson updated successfully' });

    } catch (error) {
        res.status(400).json({ message: 'Update failed' });
    }
});

// SEARCH lessons
router.get('/search', async (req, res) => {
    try {
        const q = req.query.q?.toString().trim().toLowerCase();

        if (!q) {
            return res.status(400).json({ message: 'Please enter a search term' });
        }

        const lessons = await getDB().collection('lessons').find().toArray();

        const results = lessons.filter(lesson =>
            lesson.topic.toLowerCase().includes(q) ||
            lesson.location.toLowerCase().includes(q) ||
            String(lesson.price).includes(q) ||
            String(lesson.space).includes(q)
        );

        res.json(results);

    } catch (error) {
        res.status(500).json({ message: 'Search failed' });
    }
});

export default router;