const { body, validationResult } = require("express-validator");

// ==============================
// Validation Result Middleware
// ==============================

const validate = (req, res, next) => {

    const errors = validationResult(req);

    if (!errors.isEmpty()) {

        return res.status(400).json({

            success: false,

            errors: errors.array()

        });

    }

    next();

};

// ==============================
// Register Validation
// ==============================

const registerValidation = [

    body("name")
        .trim()
        .notEmpty()
        .withMessage("Name is required"),

    body("email")
        .isEmail()
        .withMessage("Enter a valid email"),

    body("password")
        .isLength({ min: 6 })
        .withMessage("Password must be at least 6 characters"),

    body("role")
        .optional()
        .isIn(["member", "librarian"])
        .withMessage("Invalid role"),

    validate

];

// ==============================
// Login Validation
// ==============================

const loginValidation = [

    body("email")
        .isEmail()
        .withMessage("Valid email required"),

    body("password")
        .notEmpty()
        .withMessage("Password is required"),

    validate

];

// ==============================
// Book Validation
// ==============================

const bookValidation = [

    body("title")
        .notEmpty()
        .withMessage("Title is required"),

    body("author")
        .notEmpty()
        .withMessage("Author is required"),

    body("isbn")
        .notEmpty()
        .withMessage("ISBN is required"),

    body("category")
        .notEmpty()
        .withMessage("Category is required"),

    body("quantity")
        .isInt({ min: 1 })
        .withMessage("Quantity must be greater than 0"),

    validate

];

module.exports = {

    registerValidation,

    loginValidation,

    bookValidation

};