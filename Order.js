const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema({
    items: {
        type: Array,
        required: true
    }
});

module.exports = mongoose.model("Order", orderSchema);