import express from 'express';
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

export default router;