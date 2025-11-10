const request = require('supertest');
const app = require('../server'); // Import your Express app

describe('Book API', () => {
    // Write tests here

    // Test for GET /books
    test('should return all books', async () => {
        const response = await request(app).get('/books');

        expect(response.status).toBe(200);
        expect(response.body).toHaveLength(5); // Assuming 5 books in your data 
    });

    // Test for GET /books/:id
    test('should return book by ID', async () => {
        const response = await request(app).get('/books/1');

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('id', 1);
        expect(response.body).toHaveProperty('title');
    });

    // Shouldn't find a book
    test('should return book by ID', async () => {
        const response = await request(app).get('/books/999');
    
        expect(response.status).toBe(404);
        expect(response.body).toHaveProperty('error');
    });


    // Test for POST /books
    test('should create a new book', async () => {
        const newBook = {
            title: "Isaac's Adventures",
            author: "Big Stan",
            genre: "Adventure",
            copiesAvailable: 10
        };

        const response = await request(app)
            .post('/books')
            .send(newBook);
    
            expect(response.status).toBe(201);
            expect(response.body).toHaveProperty('id');
        expect(response.body.title).toBe('Isaac\'s Adventures');
    });


    // Test for PUT /books/:id
    test('should update existing book', async () => {
        const updatedBook = {
            title: "To Kill a Mockingbird",
            author: "Harper Lee",
            genre: "Action",
            copiesAvailable: 3
        };

        const response = await request(app)
            .put('/books/2')
            .send(updatedBook);
    
        expect(response.status).toBe(200);
        expect(response.body.genre).toBe('Action');
    });


    // Test for DELETE /books/:id
    test('should delete existing book', async () => {
        const response = await request(app).delete('/books/1');

        expect(response.status).toBe(200);
        expect(response.body).toHaveProperty('message');
    });
});