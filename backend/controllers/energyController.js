const EnergyEntry = require("../models/EnergyEntry");

const createEnergyEntry = async (req, res) => {

    try {

        const entry = await EnergyEntry.create(req.body);

        res.status(201).json({
            message: "Energy entry created",
            entry: entry
        });

    } catch (error) {

        res.status(500).json({
            message: "Failed to create energy entry",
            error: error.message
        });

    }
};


const getAllEnergyEntries = async (req, res) => {

    try {

        const entries = await EnergyEntry.find();

        res.json(entries);

    } catch (error) {

        res.status(500).json({
            message: "Failed to fetch energy entries",
            error: error.message
        });

    }

};


const getEnergyEntry = async (req, res) => {

    try {

        const id = req.params.id;

        const entry = await EnergyEntry.findById(id);

        if (!entry) {
            return res.status(404).json({
                message: "Energy entry not found"
            });
        }

        res.json(entry);

    } catch (error) {

        res.status(500).json({
            message: "Failed to fetch energy entry",
            error: error.message
        });

    }

};


const updateEnergyEntry = async (req, res) => {

    try {

        const id = req.params.id;

        // 1. Find the existing entry
        const existingEntry = await EnergyEntry.findById(id);

        if (!existingEntry) {
            return res.status(404).json({
                message: "Energy entry not found"
            });
        }

        // 2. Combine existing values with new values
        const updatedData = {
            ...existingEntry.toObject(),
            ...req.body
        };

        // 3. Calculate the new total
        const total =
            updatedData.studying +
            updatedData.coding +
            updatedData.sports +
            updatedData.entertainment +
            updatedData.social +
            updatedData.other;

        // 4. Check total
        if (total !== 100) {
            return res.status(400).json({
                message: "Energy percentages must total 100%",
                currentTotal: total
            });
        }

        const updatedEntry = await EnergyEntry.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        res.json({
            message: "Energy entry updated",
            entry: updatedEntry
        });

    } catch (error) {

        res.status(500).json({
            message: "Failed to update energy entry",
            error: error.message
        });

    }

};

const deleteEnergyEntry = async (req, res) => {

    try {

        const id = req.params.id;

        const deletedEntry = await EnergyEntry.findByIdAndDelete(id);

        if (!deletedEntry) {
            return res.status(404).json({
                message: "Energy entry not found"
            });
        }

        res.json({
            message: "Energy entry deleted",
            entry: deletedEntry
        });

    } catch (error) {

        res.status(500).json({
            message: "Failed to delete energy entry",
            error: error.message
        });

    }

};


module.exports = {
    createEnergyEntry,
    getAllEnergyEntries,
    getEnergyEntry,
    updateEnergyEntry,
    deleteEnergyEntry
};