const fs        = require('fs');
const { getDb } = require('../database.js')
const express   = require('express');
const router    = express.Router();

router.get('/dashboard', async (req, res) => {
    if (!req.session.user) {
        return res.redirect('/login');
    }

    let db = await getDb();
    
    try {
        const isAdmin = await db.isAdmin(req.session.user);
        const flagMessage = isAdmin ? fs.readFileSync('/flag') : '🚨 Log in as admin@hackthebox.com to see the flag here 🚨';

        res.render('dashboard', {
            user: req.session.user, 
            flagMessage: flagMessage 
        });
    } catch (error) {
        console.error('Dashboard error:', error);
        res.status(500).send('An error occurred.');
    }
});

module.exports = router;