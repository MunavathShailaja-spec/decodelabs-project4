
const Coffee = require("./models/Coffee");
const Order = require("./models/Order");

require("dotenv").config();

console.log(process.env.MONGO_URI);

const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

mongoose.connect("mongodb://127.0.0.1:27017/brewhaven")
.then(() => {
    console.log("✅ MongoDB Connected");
})
.catch((error) => {
    console.log("❌ Database Error:", error);
});

app.use(cors());
app.use(express.json());

const PORT = 3000;

/* Middleware */
app.use(express.json());

/* Sample Coffee Data */
app.get("/coffee", async (req, res) => {
    const coffees = await Coffee.find();
    res.json(coffees);
});
   




/* POST New Coffee */
app.post("/coffee", async (req, res) => {

    const { name, price } = req.body;

    const coffee = new Coffee({
        name,
        price
    });

    await coffee.save();

    res.status(201).json({
        message: "Coffee added successfully",
        coffee
    });
});

// ================= ORDERS =================

app.get("/orders", async (req, res) => {

    const orders = await Order.find();

    res.json(orders);
});
// GET Orders

// POST Order
app.post("/orders", async (req, res) => {

    const { items } = req.body;

    const order = new Order({
        items
    });

    await order.save();

    res.status(201).json({
        message: "Order placed successfully ☕"
    });
});

app.delete("/reset", async (req, res) => {
    await Coffee.deleteMany({});
    res.send("All coffees deleted");
});


app.get("/test", (req, res) => {
    res.send("NEW CODE RUNNING");
});


app.get("/debug", async (req, res) => {
    const coffees = await Coffee.find();
    res.json({
        count: coffees.length,
        coffees
    });
});

/* Start Server */
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});