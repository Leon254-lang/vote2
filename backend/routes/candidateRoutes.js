const express = require("express");
const candidateController = require("../controllers/candidateController");
const { auth, adminOnly } = require("../middleware/auth");

const router = express.Router();

// Add Candidate (Admin only)
router.post("/", auth, adminOnly, candidateController.addCandidate);

// Get All Candidates
router.get("/", candidateController.getAllCandidates);

// Get Candidates by Election
router.get("/election/:electionId", candidateController.getCandidatesByElection);

// Get Candidate by ID
router.get("/:id", candidateController.getCandidateById);

// Update Candidate (Admin only)
router.put("/:id", auth, adminOnly, candidateController.updateCandidate);

// Delete Candidate (Admin only)
router.delete("/:id", auth, adminOnly, candidateController.deleteCandidate);

// Get Election Results
router.get("/election/:electionId/results", candidateController.getElectionResults);

module.exports = router;
