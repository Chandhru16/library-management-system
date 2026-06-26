const User = require("../models/User");
const Borrow = require("../models/Borrow");

// ==============================
// Get All Members
// GET /api/members
// Librarian Only
// ==============================

exports.getMembers = async (req, res) => {

    try {

        const members = await User.find({
            role: "member"
        }).select("-password");

        res.status(200).json({
            success: true,
            totalMembers: members.length,
            members
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==============================
// Delete Member
// DELETE /api/members/:id
// Librarian Only
// ==============================

exports.deleteMember = async (req, res) => {

    try {

        const member = await User.findById(req.params.id);

        if (!member) {

            return res.status(404).json({
                success: false,
                message: "Member not found"
            });

        }

        if (member.role !== "member") {

            return res.status(400).json({
                success: false,
                message: "Only members can be deleted."
            });

        }

        await member.deleteOne();

        res.status(200).json({
            success: true,
            message: "Member deleted successfully."
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==============================
// Logged In User Profile
// GET /api/members/me
// ==============================

exports.myProfile = async (req, res) => {

    try {

        const user = await User.findById(req.user._id).select("-password");

        res.status(200).json({
            success: true,
            user
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }

};

// ==============================
// My Borrowed Books
// GET /api/members/me/books
// ==============================

exports.myBorrowedBooks = async (req, res) => {

    try {

        const books = await Borrow.find({

            memberId: req.user._id,

            status: "borrowed"

        })
        .populate("bookId")
        .sort({ borrowDate: -1 });

        res.status(200).json({

            success: true,

            totalBorrowed: books.length,

            books

        });

    } catch (error) {

        res.status(500).json({

            success: false,

            message: error.message

        });

    }

};