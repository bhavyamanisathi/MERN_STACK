const express = require('express');
const cookieParser = require('cookie-parser');
const session = require('express-session');
const app = express();

// Initialize Middlewares
app.use(cookieParser());
app.use(session({
    secret: 'university-secret-key',
    resave: false,
    saveUninitialized: true
}));

app.get('/', (req, res) => {
    // 1. Logic for Cookies (Last visit time)
    let lastVisit = req.cookies.visitTime || "This is your first visit!";
    res.cookie('visitTime', new Date().toLocaleTimeString());

    // 2. Logic for Sessions (Page view counter)
    if (req.session.pageViews) {
        req.session.pageViews++;
    } else {
        req.session.pageViews = 1;
    }

    res.send(`
        <h1>Express Cookies & Sessions Demo</h1>
        <hr>
        <p><b>Cookie Data (Browser):</b> Last time you were here: ${lastVisit}</p>
        <p><b>Session Data (Server):</b> You have refreshed this page ${req.session.pageViews} times.</p>
        <p><i>Note: Cookies stay even if you restart the server. Sessions reset if the server restarts.</i></p>
    `);
});

app.listen(3001, () => {
    console.log('Demo running at http://localhost:3001');
});