const mongoose = require("mongoose");

const enquirySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true
    },

    phone: {
        type: String,
        required: true
    },

    plan: {
        type: String,
        required: true
    },

    message: {
        type: String
    },

    createdAt: {
        type: Date,
        default: Date.now
    }
});

const Enquiry = mongoose.model("Enquiry", enquirySchema);

module.exports = Enquiry;