const express = require("express");

const router = express.Router();

const {
    addBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook
} = require("../controllers/bookController");

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {
    bookValidation
} = require("../validators/validationRules");

/**
 * @swagger
 * tags:
 *   name: Books
 *   description: Book Management APIs
 */

/**
 * @swagger
 * /api/books:
 *   post:
 *     summary: Add a new book
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       201:
 *         description: Book added successfully
 */
router.post(
    "/",
    protect,
    authorize("librarian"),
    bookValidation,
    addBook
);

/**
 * @swagger
 * /api/books:
 *   get:
 *     summary: Get all books
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: List of books
 */
router.get(
    "/",
    protect,
    getBooks
);

/**
 * @swagger
 * /api/books/{id}:
 *   get:
 *     summary: Get single book
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 */
router.get(
    "/:id",
    protect,
    getBookById
);

/**
 * @swagger
 * /api/books/{id}:
 *   put:
 *     summary: Update a book
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 */
router.put(
    "/:id",
    protect,
    authorize("librarian"),
    updateBook
);

/**
 * @swagger
 * /api/books/{id}:
 *   delete:
 *     summary: Delete a book
 *     tags: [Books]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
    "/:id",
    protect,
    authorize("librarian"),
    deleteBook
);

module.exports = router;