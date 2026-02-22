const express = require('express');
const app = express();
app.use(express.json());
const PORT = 3000;

// Books for bookstore API
let books = [
    {
        id: 1,
        title: "The Great Gatsby",
        author: "F. Scott Fitzgerald",
        genre: "Fiction",
        copiesAvailable: 5
    },
    {
        id: 2,
        title: "To Kill a Mockingbird",
        author: "Harper Lee",
        genre: "Fiction",
        copiesAvailable: 3
    },
    {
        id: 3,
        title: "1984",
        author: "George Orwell",
        genre: "Dystopian Fiction",
        copiesAvailable: 7
    }
];

// GET all books
app.get('/api/books', (req, res) => {
    res.json(books);
});

// GET book by ID
app.get('/api/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send('Book not found');
    res.json(book);
});

// POST new book
app.post('/api/books', (req, res) => {
    const newBook = {
        id: books.length + 1,
        title: req.body.title,
        author: req.body.author,
        genre: req.body.genre,
        copiesAvailable: req.body.copiesAvailable
    };
    books.push(newBook);
    res.status(201).json(newBook);
});

// PUT update book
app.put('/api/books/:id', (req, res) => {
    const book = books.find(b => b.id === parseInt(req.params.id));
    if (!book) return res.status(404).send('Book not found');

    book.title = req.body.title;
    book.author = req.body.author;
    book.genre = req.body.genre;
    book.copiesAvailable = req.body.copiesAvailable;

    res.json(book);
});

// DELETE book
app.delete('/api/books/:id', (req, res) => {
    const index = books.findIndex(b => b.id === parseInt(req.params.id));
    if (index === -1) return res.status(404).send('Book not found');

    const deletedBook = books.splice(index, 1);
    res.json(deletedBook[0]);
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
module.exports = app; // needed for automated testing