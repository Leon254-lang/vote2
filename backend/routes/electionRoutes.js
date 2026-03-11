const express = require("express");
const electionController = require("../controllers/electionController");
const { auth, adminOnly } = require("../middleware/auth");

const router = express.Router();

// Create Election (Admin only)
router.post("/", auth, adminOnly, electionController.createElection);

// Get All Elections
router.get("/", electionController.getAllElections);

// Get Election by ID
router.get("/:id", electionController.getElectionById);

// Update Election (Admin only)
router.put("/:id", auth, adminOnly, electionController.updateElection);

// Delete Election (Admin only)
router.delete("/:id", auth, adminOnly, electionController.deleteElection);

// Update Election Status (Admin only)
router.put("/:id/status", auth, adminOnly, electionController.updateElectionStatus);

module.exports = router;
