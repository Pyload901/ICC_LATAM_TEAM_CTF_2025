const path      = require('path');
const validator = require('validator');
const { getDb } = require('../database.js')
const express   = require('express');
const router    = express.Router();

router.get('/register', (req, res) => {
    res.sendFile(path.resolve('views/register.html'));
});

router.post('/api/register', async (req, res) => {
    const { email, password } = req.body;
    const sendResponse = (success, message) => res.json({ success, message });

    if (!email || !password) {
        sendResponse(false, 'Email and password are required.');
        return;
    }

    if (!validator.isEmail(email)) {
        sendResponse(false, 'Invalid email format.');
        return;
    }

    let db = await getDb();

    try {
        const userExists = await db.userExistsByEmail(email);
        if (userExists) {
            sendResponse(false, 'User already exists with this email.');
        } else {
            await db.register(email, password);
            sendResponse(true, 'User registered successfully.');
        }
    } catch (error) {
        console.error('Registration error:', error);
        sendResponse(false, 'An error occurred during registration.');
    }
});

module.exports = router;