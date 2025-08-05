const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = 3500;
const books = [];
app.use(bodyParser.json());

app.get('/books', (req, res) => {
    res.json(books);
});

app.post('/books', (req, res) => {
    const book = req.body;
    if (!book.title || !book.author) {
        return res.status(400).json({ error: 'Title and author are required' });
    }
    books.push(book);
    res.status(201).json(book);
});

app.get('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id, 10);
    const book = books[bookId];
    if (!book) {
        return res.status(404).json({ error: 'Book not found' });
    }
    res.json(book);
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});