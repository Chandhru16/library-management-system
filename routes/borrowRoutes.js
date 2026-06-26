const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");

const authorize = require("../middleware/roleMiddleware");

const {

    borrowBook,

    returnBook

} = require("../controllers/borrowController");

// Borrow Book

router.post(

    "/:id/borrow",

    protect,

    authorize("member"),

    borrowBook

);

// Return Book

router.post(

    "/:id/return",

    protect,

    authorize("member"),

    returnBook

);

module.exports = router;