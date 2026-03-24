const express = require('express');
const app = express();

app.set('view engine', 'ejs');

app.get('/list', (req, res) => {
    const data = [
        { name: 'Alice', major: 'Computer Science' },
        { name: 'Bob', major: 'Data Science' },
        { name: 'Charlie', major: 'Cyber Security' }
    ];
    res.render('studentList', { students: data });
});

app.listen(3000, () => console.log('9a running: http://localhost:3000/list'));