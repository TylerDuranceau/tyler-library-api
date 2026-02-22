const request = require('supertest');
const app = require('../server'); // make sure the path matches your server.js

describe('Books API', () => {
  it('GET /api/books returns all books', async () => {
    const res = await request(app).get('/api/books');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  it('GET /api/books/:id returns a book', async () => {
    const res = await request(app).get('/api/books/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
  });

  it('GET /api/books/:id returns 404 if not found', async () => {
    const res = await request(app).get('/api/books/999');
    expect(res.statusCode).toBe(404);
  });

  it('POST /api/books creates a new book', async () => {
    const res = await request(app)
      .post('/api/books')
      .send({ title: 'New Book', author: 'Tyler Duranceau', genre: 'Fiction', copiesAvailable: 2 });
    expect(res.statusCode).toBe(201);
    expect(res.body.title).toBe('New Book');
  });

  it('PUT /api/books/:id updates a book', async () => {
    const res = await request(app)
      .put('/api/books/1')
      .send({ title: 'Updated Book', author: 'Updated Author', genre: 'Drama', copiesAvailable: 10 });
    expect(res.statusCode).toBe(200);
    expect(res.body.title).toBe('Updated Book');
  });

  it('DELETE /api/books/:id deletes a book', async () => {
    const res = await request(app).delete('/api/books/1');
    expect(res.statusCode).toBe(200);
    expect(res.body.id).toBe(1);
  });
});