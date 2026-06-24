const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    title: String,
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Author'
    },
    available: { type: Boolean, default: true }
});

module.exports = mongoose.model('Book', bookSchema);