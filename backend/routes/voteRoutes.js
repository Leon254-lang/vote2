const express = require("express");
const voteController = require("../controllers/voteController");
const { auth, adminOnly } = require("../middleware/auth");

const router = express.Router();

// Cast Vote (Authenticated users)
router.post("/cast", auth, voteController.castVote);

// Get Vote by ID
router.get("/:id", auth, voteController.getVote);

// Get User's Votes
router.get("/user/my-votes", auth, voteController.getUserVotes);

// Get All Votes for an Election (Admin only)
router.get("/election/:electionId", auth, adminOnly, voteController.getElectionVotes);

// Check if User Has Voted in Election
router.get("/election/:electionId/check", auth, voteController.checkUserVote);

// Delete Vote (Admin only)
router.delete("/:id", auth, adminOnly, voteController.deleteVote);

module.exports = router;
