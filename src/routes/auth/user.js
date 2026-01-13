const express = require('express');
const router = express.Router();
const { signupSchema} = require('../../schemas');
const { User } = require('../../db');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

router.post('/signup', async (req, res) => {
    const result = signupSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            "success": false,
            "data": null,
            "error": "INVALID_REQUEST"
        });
    }
    
    const { name, email, password, role} = result.data;

    const existingUser = await User.findOne({ email})
    if (existingUser) {
        return res.status(400).json({
            "success": false,
            "data": null,
            "error": "EMAIL_ALREADY_EXISTS"
        });
    }

    const hashedPassword = await bcrypt.hash(password, 12);


    await User.create({
        name: name,
        email: email,
        password: hashedPassword,
        role: role || 'contestee'
    })

    res.status(201).json({
        "success": true,
        "data": {
            "id": userId,
            "name": name,
            "email": email,
            "role": role,
        },
        "error": null
    }) 
});

router.post('/login', async (req, res) => {
    const result = loginSchema.safeParse(req.body);
    if (!result.success) {
        return res.status(400).json({
            "success": false,
            "data": null,
            "error": "INVALID_REQUEST"
        })
    }
     const { email, password} = result.data;

    const user = await User.findOne({ email });
    if (!user) {
        return res.status(400).json({
            "success": false,
            "data": null,
            "error": "INVALID_REQUEST"
        })
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res.status(401).json({
            "success": false,
            "data": null,
            "error": "INVALID_CREDENTIALS"
        })
    }

    const token = jwt.sign({ id: user._id, role: user.role}, process.env.JWT_SECRET, { expiresIn: '1h'});

    res.status(200).json({
        "success": true,
        "data": {
            "token": token
        },
        "error": null
    }) 
});

module.exports = router;