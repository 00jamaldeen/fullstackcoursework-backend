import express from 'express';
import { ObjectId } from 'mongodb';
import { getDB } from '../config/db.js';

const router = express.Router();

router.post('/', async (req, res) => {
    try {
        const { name, phone, items, totalPrice } = req.body;

        if (!name || !phone || !Array.isArray(items) || items.length === 0 ||
            typeof totalPrice !== 'number') {
            return res.status(400).json({ message: 'Please provide valid order details' });
        }

        const order = {
            name,
            phone,
            items: items.map(item => ({
                lessonId: new ObjectId(item.lessonId),
                quantity: item.quantity,
                priceAtPurchase: item.priceAtPurchase
            })),
            totalPrice,
            createdAt: new Date()
        };

        await getDB().collection('orders').insertOne(order);

        res.status(201).json({
            message: 'Order saved successfully'
        });

    } catch (error) {
        res.status(500).json({
            message: 'Could not save order'
        });
    }
});

export default router;