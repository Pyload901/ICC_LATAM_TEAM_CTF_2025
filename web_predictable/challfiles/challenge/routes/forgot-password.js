const path      = require('path');
const validator = require('validator');
const { getDb } = require('../database.js')
const express   = require('express');
const router    = express.Router();

const ResetToken = require('../helpers/ResetToken.js');

router.get('/forgot-password', (req, res) => {
    res.sendFile(path.resolve('views/forgot-password.html'));
});

router.post('/api/forgot-password', async (req, res) => {
    const { email } = req.body;
    const sendResponse = (success, message, iframe = null) => {
        return iframe ? res.json({ success, message, iframe }) : res.json({ success, message });
    };

    if (!email) {
        sendResponse(false, 'Email is required.');
        return;
    }

    if (!validator.isEmail(email)) {
        sendResponse(false, 'Invalid email format.');
        return;
    }

    let db = await getDb();

    const userExists = await db.userExistsByEmail(email);

    if (!userExists) {
        sendResponse(false, 'User does not exist with this email.');
        return;
    }

    let isAdmin = await db.isAdmin(email);

    try {
        const resetOutcome = await ResetToken.generateOrResend(email, isAdmin);
        if (!resetOutcome.success) {
            sendResponse(false, resetOutcome.message);
        } else {
            sendResponse(true, resetOutcome.message, resetOutcome.iframe || undefined);
        }
    } catch (error) {
        console.error(error);
        sendResponse(false, 'An error occurred while processing your request.');
    }
});

module.exports = router;