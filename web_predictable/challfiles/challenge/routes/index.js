const express   = require('express');
const router    = express.Router();

router.get('/', (req, res) => {
    if (req.session.isLoggedIn) {
        res.redirect('/dashboard');
    } else {
        res.redirect('/register');
    }
});

router.get('/logout', (req, res) => {
    req.session.destroy(err => {
        if (err) {
            console.error('Session destruction error:', err);
            res.status(500).send('Something went wrong.')
        } else {
            res.redirect('/login?logout=success');
        }
    });
});
module.exports = router;