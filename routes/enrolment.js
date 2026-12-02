import express from 'express';
import { ObjectId } from 'mongodb';
import { getDB } from '../config/db.js';

const router = express.Router();

router.get('/:lessonid', async (req, res) => {
    try {
        const id = new ObjectId(req.params.lessonid);

        const orders = await getDB().collection('orders')
            .find({ 'items.lessonId': id }).toArray();

        let enrolment = 0;

        orders.forEach(order => {
            order.items.forEach(item => {
                if (item.lessonId.equals(id)) {
                    enrolment += item.quantity;
                }
            });
        });

        res.json({ enrolment });

    } catch (error) {
        res.status(400).json({ message: 'Invalid lesson ID' });
    }
});

export default router;