const express = require("express");

const router = express.Router();

const protect = require("../middleware/authMiddleware");
const authorize = require("../middleware/roleMiddleware");

const {

    getMembers,

    deleteMember,

    myProfile,

    myBorrowedBooks

} = require("../controllers/memberController");

// Logged In User

router.get(
    "/me",
    protect,
    myProfile
);

router.get(
    "/me/books",
    protect,
    authorize("member"),
    myBorrowedBooks
);

// Librarian Only

router.get(
    "/",
    protect,
    authorize("librarian"),
    getMembers
);

router.delete(
    "/:id",
    protect,
    authorize("librarian"),
    deleteMember
);

module.exports = router;