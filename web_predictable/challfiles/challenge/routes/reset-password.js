const { getDb } = require('../database.js')
const express   = require('express');
const router    = express.Router();

const ResetToken = require('../helpers/ResetToken');

router.post('/api/reset-password', async (req, res) => {
    const { email, token, newPassword } = req.body;
    const sendResponse = (success, message) => res.json({ success, message });

    if (!email || !token || !newPassword) {
        sendResponse(false, 'All fields are required.');
        return;
    }

    const db = await getDb(); 

    const userExists = await db.userExistsByEmail(email);

    if (!userExists) {
        sendResponse(false, 'User does not exist with this email.');
        return;
    }

    try {
        const isValidToken = await ResetToken.validate(email, token);
        if (!isValidToken) {
            sendResponse(false, 'Invalid or expired reset token.');
            return;
        }

        const updateOutcome = await ResetToken.updatePassword(email, newPassword);
        if (!updateOutcome.success) {
            sendResponse(false, 'Failed to update the password.');
        } else {
            sendResponse(true, 'Password updated successfully.');
        }
    } catch (error) {
        console.error('Error during password reset:', error);
        sendResponse(false, 'An error occurred while processing your request.');
    }
});

module.exports = router;