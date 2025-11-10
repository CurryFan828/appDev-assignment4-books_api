// Setup Express server
// 1) Import Express
const express = require('express');

//2) Create an Express application and define the port
const app = express();
const port = 3000;

// 4) Middleware to parse JSON requests
app.use(express.json());


// Books for bookstore API
const books = [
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
    },
    // Added for practice
    {
        id: 4,
        title: "The Catcher in the Rye",
        author: "J.D. Salinger",
        genre: "Fiction",
        copiesAvailable: 4
    },
    {
        id: 5,
        title: "Brave New World",
        author: "Aldous Huxley",
        genre: "Dystopian Fiction",
        copiesAvailable: 6
    }
];


// Listen for the connection on the defined path
if (require.main === module) {
    app.listen(port, () => {
        console.log(`API server running at http://localhost:${port}`);
    });
}


// Create your REST API here with the following endpoints:
// 'GET /api/books': 'Get all books',
app.get('/books', (req, res) => {
    // Sends back the books as JSON as the 
    // response to the request
    res.json(books);
});


// 'GET /api/books/:id': 'Get a specific book'
app.get('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
    const book = books.find(b => b.id === bookId);
     
    // Return book if found
    if (book) {
        res.json(book);
    } else {
        res.status(404).json({ error: 'Book not found' });
    }
});


// 'POST /api/books': 'Add a new book'
app.post('/books', (req, res) => {
    // Extract book details from request body
    const { title, author, genre, copiesAvailable } = req.body;

    // Create a new book object with generated id
    const newBook = {
        id: books.length + 1,
        title,
        author,
        genre,
        copiesAvailable
    }

    // Add the new book to the books array
    books.push(newBook);

    // Return the new book with 201 status
    res.status(201).json(newBook);
});


// 'PUT /api/books/:id': 'Update a book'
app.put('/books/:id', (req, res) => {
    // Extract the id from endpoint using rq.params.id
    const bookId = parseInt(req.params.id);

    // Extract the book information stored in the body of the request
    const { title, author, genre, copiesAvailable } = req.body;
  
    // Using the ID in the request, we use .findIndex() to find 
    // the value of the index in the array that maps to the provided ID.
    // Find the book to update
    const bookIndex = books.findIndex(b => b.id === bookId);

    // If ID is not valid, return 404 because it doesn't exist
    if (bookIndex === -1) {
        return res.status(404).json({ error: 'Book not found' });
    }

    // Update the book
    books[bookIndex] = {
        id: bookId,
        title,
        author,
        genre, 
        copiesAvailable
    };

    // Return the updated book
    res.json(books[bookIndex]);
});

// 'DELETE /api/books/:id': 'Delete a book'
app.delete('/books/:id', (req, res) => {
    const bookId = parseInt(req.params.id);
  
    // Find the book index
    const bookIndex = books.findIndex(b => b.id === bookId);
  
    if (bookIndex === -1) {
        return res.status(404).json({ error: 'Book not found' });
    }
  
    // Remove the book from array
    const deletedBook = books.splice(bookIndex, 1)[0];
  
    // Return the deleted book
    res.json({ message: 'Book deleted successfully', book: deletedBook });
});


module.exports = app;
