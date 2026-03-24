const express = require('express');
const app = express();

app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

let dataStore = ["HTML", "CSS", "Node.js"]; // Mock database

// Retrieve and Display
app.get('/', (req, res) => {
    res.render('index', { items: dataStore });
});

// Add Resource
app.post('/add', (req, res) => {
    dataStore.push(req.body.newItem);
    res.redirect('/');
});

// Delete Resource (Specified by Index)
app.get('/delete/:id', (req, res) => {
    const id = req.params.id;
    dataStore.splice(id, 1);
    res.redirect('/');
});

app.listen(3002, () => console.log('Templating app running on http://localhost:3002'));