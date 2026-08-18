const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const energyRoutes = require("./routes/energyRoutes");
const errorHandler = require("./middleware/errorMiddleware");

const app = express();


app.use(express.json());


app.use("/api/energy", energyRoutes);


app.get("/", (req, res) => {
    res.json({
        message: "StatTracker API is running!"
    });
});

app.use(errorHandler);
mongoose.connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });


app.listen(3000, () => {
    console.log("StatTracker server running on port 3000");
});