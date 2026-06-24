const router = require('express').Router();
const Author = require('../models/author');
const auth = require('../middleware/auth');

router.get('/', auth, async (req, res) => {
    const authors = await Author.find();
    res.json(authors);
});

router.post('/', auth, async (req, res) => {
    const author = new Author(req.body);
    await author.save();
    res.json(author);
});

module.exports = router;