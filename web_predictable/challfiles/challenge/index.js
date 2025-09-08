const express   = require('express');
const app       = express();
const session   = require('express-session');
const path      = require('path');
const crypto    = require('crypto');

const indexRoute            = require('./routes')
const dashboardRoute        = require('./routes/dashboard');
const forgotPasswordRoute   = require('./routes/forgot-password');
const loginRoute            = require('./routes/login');
const registerRoute         = require('./routes/register');
const resetPasswordRoute    = require('./routes/reset-password');

app.use(express.json());

app.set('view engine', 'ejs')
app.set('views', './views');
app.use('/static', express.static(path.resolve('static')));
app.use(session({
    secret: crypto.randomBytes(16).toString('hex'),
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }
}));

app.use(indexRoute);
app.use(dashboardRoute);
app.use(forgotPasswordRoute);
app.use(loginRoute);
app.use(registerRoute);
app.use(resetPasswordRoute);

app.all('*', (req, res) => {
    return res.status(404).send('404 page not found');
});

(async () => {
    app.listen(1337, () => console.log('Listening on port 1337'));
})();
