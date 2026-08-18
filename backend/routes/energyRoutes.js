const express = require("express");

const router = express.Router();

const {
    createEnergyEntry,
    getAllEnergyEntries,
    getEnergyEntry,
    updateEnergyEntry,
    deleteEnergyEntry
} = require("../controllers/energyController");


router.post("/", createEnergyEntry);

router.get("/", getAllEnergyEntries);

router.get("/:id", getEnergyEntry);

router.put("/:id", updateEnergyEntry);

router.delete("/:id", deleteEnergyEntry);


module.exports = router;