const Book = require("../models/Book");
const Borrow = require("../models/Borrow");

// =======================================
// Borrow Book
// POST /api/books/:id/borrow
// Member Only
// =======================================

exports.borrowBook = async (req, res) => {

    try {

        const memberId = req.user._id;

        const bookId = req.params.id;

        // Check Book Exists
        const book = await Book.findById(bookId);

        if (!book) {

            return res.status(404).json({
                success: false,
                message: "Book not found."
            });

        }

        // Check Availability
        if (book.availableQuantity <= 0) {

            return res.status(400).json({
                success: false,
                message: "Book is currently unavailable."
            });

        }

        // Already Borrowed?
        const alreadyBorrowed = await Borrow.findOne({

            memberId,

            bookId,

            status: "borrowed"

        });

        if (alreadyBorrowed) {

            return res.status(400).json({
                success: false,
                message: "You already borrowed this book."
            });

        }

        // Create Borrow Record

        const borrow = await Borrow.create({

            memberId,

            bookId,

            borrowDate: new Date(),

            status: "borrowed"

        });

        // Reduce Quantity

        book.availableQuantity -= 1;

        await book.save();

        res.status(201).json({

            success: true,

            message: "Book borrowed successfully.",

            borrow

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};

// =======================================
// Return Book
// POST /api/books/:id/return
// Member Only
// =======================================

exports.returnBook = async (req, res) => {

    try {

        const memberId = req.user._id;

        const bookId = req.params.id;

        // Find Borrow Record

        const borrow = await Borrow.findOne({

            memberId,

            bookId,

            status: "borrowed"

        });

        if (!borrow) {

            return res.status(400).json({

                success: false,

                message: "Borrow record not found."

            });

        }

        // Update Borrow Record

        borrow.status = "returned";

        borrow.returnDate = new Date();

        await borrow.save();

        // Increase Quantity

        const book = await Book.findById(bookId);

        book.availableQuantity += 1;

        await book.save();

        res.status(200).json({

            success: true,

            message: "Book returned successfully."

        });

    }

    catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};