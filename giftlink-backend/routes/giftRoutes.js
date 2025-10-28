const express = require('express');
const { ObjectId } = require('mongodb');
const { connectToDatabase, getDatabase } = require('../models/db');

const router = express.Router();

// GET /api/gifts - Get all gifts
router.get('/', async (req, res) => {
    try {
        await connectToDatabase();
        const db = getDatabase();
        const giftsCollection = db.collection('gifts');
        
        const gifts = await giftsCollection.find({}).toArray();
        
        res.status(200).json({
            success: true,
            data: gifts,
            count: gifts.length
        });
    } catch (error) {
        console.error('Error fetching gifts:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch gifts',
            error: error.message
        });
    }
});

// GET /api/gifts/:id - Get gift by ID
router.get('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Validate ObjectId
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid gift ID format'
            });
        }
        
        await connectToDatabase();
        const db = getDatabase();
        const giftsCollection = db.collection('gifts');
        
        const gift = await giftsCollection.findOne({ _id: new ObjectId(id) });
        
        if (!gift) {
            return res.status(404).json({
                success: false,
                message: 'Gift not found'
            });
        }
        
        res.status(200).json({
            success: true,
            data: gift
        });
    } catch (error) {
        console.error('Error fetching gift by ID:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to fetch gift',
            error: error.message
        });
    }
});

// POST /api/gifts - Create new gift
router.post('/', async (req, res) => {
    try {
        const giftData = req.body;
        
        // Basic validation
        if (!giftData.name || !giftData.category || !giftData.price) {
            return res.status(400).json({
                success: false,
                message: 'Name, category, and price are required fields'
            });
        }
        
        await connectToDatabase();
        const db = getDatabase();
        const giftsCollection = db.collection('gifts');
        
        // Add timestamp
        giftData.createdAt = new Date();
        giftData.updatedAt = new Date();
        
        const result = await giftsCollection.insertOne(giftData);
        
        res.status(201).json({
            success: true,
            message: 'Gift created successfully',
            data: {
                _id: result.insertedId,
                ...giftData
            }
        });
    } catch (error) {
        console.error('Error creating gift:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to create gift',
            error: error.message
        });
    }
});

// PUT /api/gifts/:id - Update gift
router.put('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        const updateData = req.body;
        
        // Validate ObjectId
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid gift ID format'
            });
        }
        
        await connectToDatabase();
        const db = getDatabase();
        const giftsCollection = db.collection('gifts');
        
        // Add updated timestamp
        updateData.updatedAt = new Date();
        
        const result = await giftsCollection.updateOne(
            { _id: new ObjectId(id) },
            { $set: updateData }
        );
        
        if (result.matchedCount === 0) {
            return res.status(404).json({
                success: false,
                message: 'Gift not found'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Gift updated successfully',
            modifiedCount: result.modifiedCount
        });
    } catch (error) {
        console.error('Error updating gift:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to update gift',
            error: error.message
        });
    }
});

// DELETE /api/gifts/:id - Delete gift
router.delete('/:id', async (req, res) => {
    try {
        const { id } = req.params;
        
        // Validate ObjectId
        if (!ObjectId.isValid(id)) {
            return res.status(400).json({
                success: false,
                message: 'Invalid gift ID format'
            });
        }
        
        await connectToDatabase();
        const db = getDatabase();
        const giftsCollection = db.collection('gifts');
        
        const result = await giftsCollection.deleteOne({ _id: new ObjectId(id) });
        
        if (result.deletedCount === 0) {
            return res.status(404).json({
                success: false,
                message: 'Gift not found'
            });
        }
        
        res.status(200).json({
            success: true,
            message: 'Gift deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting gift:', error);
        res.status(500).json({
            success: false,
            message: 'Failed to delete gift',
            error: error.message
        });
    }
});

module.exports = router;