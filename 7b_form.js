const express = require('express');
const app = express();

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

// 1. Route to display the Form
app.get('/form', (req, res) => {
    res.send(`
        <form action="/submit-form" method="POST">
            <input type="text" name="username" placeholder="Enter Name">
            <input type="email" name="email" placeholder="Enter Email">
            <button type="submit">Submit Data</button>
        </form>
    `);
});

// 2. Route to handle the Form POST data
app.post('/submit-form', (req, res) => {
    const userData = req.body; // Accesses form data thanks to urlencoded middleware
    console.log("Data Received:", userData);
    res.send(`<h1>Success!</h1><p>Username: ${userData.username}</p><p>Email: ${userData.email}</p>`);
});

app.listen(3001, () => console.log('Form server running on http://localhost:3001/form'));