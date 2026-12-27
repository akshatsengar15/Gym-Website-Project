
const Enquiry = require("./models/Enquiry");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const cookieParser = require("cookie-parser");
const Admin = require("./models/Admin");


const app = express();

app.use(cors({
    origin: "http://localhost:5500",
    credentials: true
}));

app.use(express.json());
app.use(cookieParser());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Error:", error.message);
    });

// Home Route
app.get("/", (req, res) => {
    res.send("Pulse Fitness Backend is Running!");
});

// Server
const PORT = process.env.PORT || 3000;

// DELETE ENQUIRY

app.delete("/api/enquiries/:id", async (req, res) => {
    try {
        const deletedEnquiry = await Enquiry.findByIdAndDelete(
            req.params.id
        );

        if (!deletedEnquiry) {
            return res.status(404).json({
                message: "Enquiry not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Enquiry deleted successfully!"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Unable to delete enquiry"
        });
    }
});



app.post("/api/admin/login", async (req, res) => {
    try {
        const { username, password } = req.body;

        const admin = await Admin.findOne({ username });

        if (!admin) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const isPasswordValid = await bcrypt.compare(
            password,
            admin.password
        );

        if (!isPasswordValid) {
            return res.status(401).json({
                message: "Invalid username or password"
            });
        }

        const token = jwt.sign(
            { adminId: admin._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.cookie("token", token, {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            maxAge: 60 * 60 * 1000
        });

        res.status(200).json({
            success: true,
            message: "Login successful!"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Login failed"
        });
    }
});





app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

// GET ALL ENQUIRIES

app.get("/api/enquiries", async (req, res) => {
    try {
        const enquiries = await Enquiry.find().sort({
            createdAt: -1
        });

        res.status(200).json(enquiries);

    } catch (error) {
        console.log(error);

        res.status(500).json({
            message: "Unable to fetch enquiries"
        });
    }
});


// POST API - Save Enquiry
app.post("/api/enquiries", async (req, res) => {

    try {
        const { name, email, phone, plan, message } = req.body;

        // Create new enquiry
        const newEnquiry = new Enquiry({
            name,
            email,
            phone,
            plan,
            message
        });

        // Save to MongoDB
        await newEnquiry.save();

        res.status(201).json({
            success: true,
            message: "Enquiry submitted successfully!"
        });

    } catch (error) {
        console.log(error);

        res.status(500).json({
            success: false,
            message: "Something went wrong!"
        });
    }

});