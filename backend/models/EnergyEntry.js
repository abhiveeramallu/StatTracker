const mongoose = require("mongoose");
const energyEntrySchema = new mongoose.Schema({
    date: {
        type: Date,
        required: true
    },
    studying: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    coding: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    sports: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    entertainment: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    social: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    },
    other: {
        type: Number,
        required: true,
        min: 0,
        max: 100
    }
});
energyEntrySchema.pre("validate", async function () {

    const total =
        this.studying +
        this.coding +
        this.sports +
        this.entertainment +
        this.social +
        this.other;

    if (total !== 100) {
        throw new Error(
            `Energy percentages must total 100%. Current total: ${total}%`
        );
    }

});
const EnergyEntry = mongoose.model(
    "EnergyEntry",
    energyEntrySchema
);
module.exports = EnergyEntry;