const express = require('express');
const router = express.Router();
const { Contest } = require('../db');
const { authenticateToken, requireRole } = require('../middleware/auth');
const { contestSchema } = require('../schemas');

router.post('/', authenticateToken, requireRole(['creator']), async (req, res) => {
    const result = contestSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            "success": false,
            "data": null,
            "error": "INVALID_REQUEST"
        })
    }

    const { title, description, start_time, end_time} = result.data;
    
    try {
        const contest = await Contest.create({
            title: title,
            description: description,
            creator_id: req.user._id,
            start_time: new Date(start_time),
            end_time: new Date(end_time)
        });

        res.status(201).json({
            "success": true,
            "data": {
                "id": contest._id,
                "title": contest.title,
                "description": contest.description,
                "creatorId": contest.creator_id,  
                "startTime": contest.start_time,  
                "endTime": contest.end_time
            },
            "error": null
        })
    } catch (error) {
        res.status(500).json({ "success": false, "data": null, "error": "SERVER_ERROR" });
    }
})

module.exports = router;