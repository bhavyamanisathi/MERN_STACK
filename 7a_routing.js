const express = require('express');
const app = express();
const port = 3000;

// Middleware to parse URL-encoded bodies (for forms)
app.use(express.urlencoded({ extended: true }));

// 1. Basic Route
app.get('/', (req, res) => {
    res.send('<h1>Welcome to the Express Home Page</h1>');
});

// 2. Route Parameters (Variables inside the URL)
// Try: http://localhost:3000/user/Alex
app.get('/user/:name', (req, res) => {
    const name = req.params.name; 
    res.send(`<h1>Hello, ${name}! This is a Route Parameter.</h1>`);
});

// 3. Query Parameters (Variables after the ?)
// Try: http://localhost:3000/search?item=laptop
app.get('/search', (req, res) => {
    const item = req.query.item;
    res.send(`<h1>Searching for: ${item}. This is a Query Parameter.</h1>`);
});

app.listen(port, () => {
    console.log(`Routing app listening at http://localhost:${port}`);
});