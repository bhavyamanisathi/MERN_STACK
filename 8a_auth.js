const express = require('express');
const session = require('express-session');
const cookieParser = require('cookie-parser');
const app = express();

app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

// Initialize Session
app.use(session({
    secret: 'mySecretKey',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 60000 } // Session expires in 1 minute
}));

// 1. Login Route
app.get('/login', (req, res) => {
    res.send(`
        <form action="/login" method="POST">
            <input type="text" name="username" placeholder="Username" required>
            <input type="password" name="password" placeholder="Password" required>
            <button>Login</button>
        </form>
    `);
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;
    // Simple check (In real apps, use a database)
    if (username === 'admin' && password === '123') {
        req.session.user = username; // Store user in session
        res.redirect('/dashboard');
    } else {
        res.send('Invalid Credentials');
    }
});

// 2. Protected Dashboard Route
app.get('/dashboard', (req, res) => {
    if (req.session.user) {
        res.send(`<h1>Welcome ${req.session.user}</h1><a href="/logout">Logout</a>`);
    } else {
        res.send('Please login first! <a href="/login">Login</a>');
    }
});

// 3. Logout
app.get('/logout', (req, res) => {
    req.session.destroy();
    res.send('Logged out successfully.');
});

app.listen(3000, () => console.log('Auth server: http://localhost:3000/login'));