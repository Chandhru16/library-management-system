const Book = require("../models/Book");

// ======================
// Add Book
// POST /api/books
// Librarian Only
// ======================

exports.addBook = async (req, res) => {
    try {

        const {
            title,
            author,
            isbn,
            category,
            quantity
        } = req.body;

        if (!title || !author || !isbn || !category || quantity == null) {
            return res.status(400).json({
                success: false,
                message: "All fields are required."
            });
        }

        const existingBook = await Book.findOne({ isbn });

        if (existingBook) {
            return res.status(400).json({
                success: false,
                message: "Book already exists."
            });
        }

        const book = await Book.create({
            title,
            author,
            isbn,
            category,
            quantity,
            availableQuantity: quantity
        });

        res.status(201).json({
            success: true,
            message: "Book added successfully.",
            book
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

// ======================
// Get All Books
// ======================

exports.getBooks = async (req, res) => {

    try {

        const page = parseInt(req.query.page) || 1;
        const limit = parseInt(req.query.limit) || 10;
        const search = req.query.search || "";
        const category = req.query.category || "";

        const query = {};

        if (search) {

            query.$or = [
                { title: { $regex: search, $options: "i" } },
                { author: { $regex: search, $options: "i" } }
            ];

        }

        if (category) {
            query.category = category;
        }

        const total = await Book.countDocuments(query);

        const books = await Book.find(query)
            .skip((page - 1) * limit)
            .limit(limit)
            .sort({ createdAt: -1 });

        res.json({
            success: true,
            total,
            page,
            totalPages: Math.ceil(total / limit),
            books
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ======================
// Get Single Book
// ======================

exports.getBookById = async (req, res) => {

    try {

        const book = await Book.findById(req.params.id);

        if (!book) {

            return res.status(404).json({
                success: false,
                message: "Book not found."
            });

        }

        res.json({
            success: true,
            book
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ======================
// Update Book
// ======================

exports.updateBook = async (req, res) => {

    try {

        const book = await Book.findById(req.params.id);

        if (!book) {

            return res.status(404).json({
                success: false,
                message: "Book not found."
            });

        }

        Object.assign(book, req.body);

        await book.save();

        res.json({
            success: true,
            message: "Book updated successfully.",
            book
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ======================
// Delete Book
// ======================

exports.deleteBook = async (req, res) => {

    try {

        const book = await Book.findById(req.params.id);

        if (!book) {

            return res.status(404).json({
                success: false,
                message: "Book not found."
            });

        }

        await book.deleteOne();

        res.json({
            success: true,
            message: "Book deleted successfully."
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};