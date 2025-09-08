const EmailHelper   = require('./EmailHelper.js')
const crypto        = require('crypto');
const { getDb }     = require("../database.js")

async function generateOrResend(email, isAdmin) {
    let db = await getDb();
    const currentTime = Date.now();

    const tokenExists = await db.checkResetTokenExists(email);
    if (tokenExists && currentTime < tokenExists.nextAllowedSendTime) {
        return { success: false, message: 'Please wait before requesting a new token.' };
    }

    const seed = email + currentTime.toString();
    const token = crypto.createHash('md5').update(seed).digest('hex');

    const expiration = currentTime + 3600000;
    const nextAllowedSendTime = currentTime + 10000;

    const addTokenSuccess = await db.addResetToken(email, token, expiration, nextAllowedSendTime);
    if (!addTokenSuccess) {
        return { success: false, message: 'Failed to store the reset token.' };
    }
    if (!isAdmin) {
        const emailResponse = await EmailHelper.sendEmail(email, token);
        if (!emailResponse.success) {
            return { success: false, message: 'Failed to send email.' };
        }
        return { success: true, message: 'Reset token generated and email is sent.', iframe: emailResponse.response };
    } else {
        return { success: true, message: 'Reset token generated but not sent for admin email.' };
    }
}

async function validate(email, tokenToValidate) {
    let db = await getDb();
    const tokenData = await db.validateResetToken(email, tokenToValidate);
    if (!tokenData) {
        return false;
    }

    await db.deleteResetToken(email);

    return true;
}

async function updatePassword(email, newPassword) {
    let db = await getDb();
    const updateResult = await db.updateUserPassword(email, newPassword);

    if (updateResult) {
        return { success: true, message: 'Password updated successfully.' };
    } else {
        return { success: false, message: 'Failed to update password.' };
    }
}


module.exports = { generateOrResend, validate, updatePassword };