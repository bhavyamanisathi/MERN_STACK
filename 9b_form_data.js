const express = require('express');
const app = express();

// Middleware to read form data
app.use(express.urlencoded({ extended: true }));

app.get('/feedback', (req, res) => {
    res.send(`
        <h2>Student Feedback Form</h2>
        <form action="/submit-feedback" method="POST">
            <textarea name="comment" placeholder="Enter your feedback here..."></textarea><br>
            <button type="submit">Submit Feedback</button>
        </form>
    `);
});

app.post('/submit-feedback', (req, res) => {
    const feedback = req.body.comment;
    res.send(`<h3>Thanks for the feedback!</h3><p>You wrote: ${feedback}</p> <a href="/feedback">Back</a>`);
});

app.listen(3001, () => console.log('9b running: http://localhost:3001/feedback'));