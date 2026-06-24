const router = require('express').Router();
const Book = require('../models/book');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
    res.json(await Book.find().populate('author'));
});

router.post('/', auth, async (req, res) => {
    const book = new Book(req.body);
    await book.save();
    res.json(book);
});

module.exports = router;