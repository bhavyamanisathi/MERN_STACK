const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const app = express();

app.use(cookieParser());
app.use(session({
    secret: 'exam-secret-key',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 } // Session expires in 1 minute
}));

app.get('/session-check', (req, res) => {
    if (!req.session.loginCount) {
        req.session.loginCount = 1;
    } else {
        req.session.loginCount++;
    }

    res.send(`
        <h1>Session Management</h1>
        <p>Your unique Session ID (Cookie): <b>${req.cookies['connect.sid']}</b></p>
        <p>Login Count for this session: <b>${req.session.loginCount}</b></p>
        <p><i>Refresh the page to see the count increase!</i></p>
    `);
});

app.listen(3002, () => console.log('9c running: http://localhost:3002/session-check'));