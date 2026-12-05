const express = require('express');
const bookRoute = express.Router();
const Book = require('../model/Book');

bookRoute.get('/', async (req, res, next) => {
  try { res.json(await Book.find()); }
  catch (err) { next(err); }
});

bookRoute.post('/add-book', async (req, res, next) => {
  try {
    const fields = ['isbn', 'title', 'author', 'description', 'published_year', 'publisher'];
    if (fields.some(key => typeof req.body[key] !== 'string' || !req.body[key].trim())) {
      return res.status(400).json({ message: 'Complete all six book fields.' });
    }
    const book = Object.fromEntries(fields.map(key => [key, req.body[key].trim()]));
    res.status(201).json(await Book.create(book));
  } catch (err) { next(err); }
});

bookRoute.delete('/delete-book/:id', async (req, res, next) => {
  try {
    if (!/^[a-f0-9]{24}$/i.test(req.params.id)) return res.status(400).json({ message: 'Invalid book ID.' });
    const book = await Book.findByIdAndDelete(req.params.id);
    if (!book) return res.status(404).json({ message: 'Book not found.' });
    res.status(200).json({ id: book._id });
  } catch (err) { next(err); }
});

module.exports = bookRoute;
