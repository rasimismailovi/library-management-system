const router = require('express').Router();
const Borrow = require('../models/borrow');
const Book = require('../models/book');
const auth = require('../middleware/auth');

router.post('/', auth, async (req, res) => {
    const book = await Book.findById(req.body.book);

    if (!book) {
        return res.status(404).json({ message: 'Book not found' });
    }

    if (!book.available) {
        return res.status(400).json({ message: 'Book already borrowed' });
    }

    const borrow = new Borrow({
        user: req.user.id,
        book: req.body.book
    });

    await borrow.save();

    book.available = false;
    await book.save();

    res.json(borrow);
});

router.get('/', auth, async (req, res) => {
    const borrows = await Borrow.find()
        .populate('user')
        .populate('book');

    res.json(borrows);
});

module.exports = router;