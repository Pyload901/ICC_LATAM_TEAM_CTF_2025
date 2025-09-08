const path      = require('path');
const validator = require('validator');
const { getDb } = require('../database.js')
const express   = require('express');
const router    = express.Router();

router.get('/login', (req, res) => {
    res.sendFile(path.resolve('views/login.html'));
});

router.post('/api/login', async (req, res) => {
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

    const db = await getDb();

    try {
        const userExists = await db.validateUser(email, password);

        if (userExists) {
            req.session.isLoggedIn = true;
            req.session.user = email;
            sendResponse(true, 'Successful login.');
        } else {
            sendResponse(false, 'Invalid credentials.');
        }
    } catch (error) {
        console.error('Login error:', error);
        sendResponse(false, 'An error occurred during login.');
    }
});

module.exports = router;