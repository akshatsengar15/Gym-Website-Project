
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
require("dotenv").config();

const Admin = require("./models/Admin");

async function createAdmin() {
    try {
        const { ADMIN_USERNAME, ADMIN_PASSWORD, MONGO_URI } = process.env;

        if (!ADMIN_USERNAME || !ADMIN_PASSWORD || !MONGO_URI) {
            throw new Error("Required environment variables are missing.");
        }

        if (ADMIN_PASSWORD.length < 12) {
            throw new Error("Password must be at least 12 characters.");
        }

        await mongoose.connect(MONGO_URI);

        const existingAdmin = await Admin.findOne({
            username: ADMIN_USERNAME
        });

        if (existingAdmin) {
            console.log("Admin already exists!");
            return;
        }

        const hashedPassword = await bcrypt.hash(ADMIN_PASSWORD, 12);

        const newAdmin = new Admin({
            username: ADMIN_USERNAME,
            password: hashedPassword
        });

        await newAdmin.save();

        console.log("Admin account created successfully!");

    } catch (error) {
        console.log("Error:", error.message);

    } finally {
        await mongoose.disconnect();
    }
}

createAdmin();
