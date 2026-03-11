const Vote = require("../models/Vote");
const User = require("../models/User");
const Candidate = require("../models/Candidate");
const Election = require("../models/Election");

// Cast Vote
exports.castVote = async (req, res) => {
  try {
    const { candidateId, electionId } = req.body;
    const voterId = req.user.id;

    if (!candidateId || !electionId) {
      return res.status(400).json({ message: "Candidate ID and Election ID are required" });
    }

    // Check if election exists
    const election = await Election.findById(electionId);
    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    // Check if election is ongoing
    if (election.status !== "ongoing") {
      return res.status(400).json({ message: "Election is not currently ongoing" });
    }

    // Check if user already voted in this election
    const existingVote = await Vote.findOne({
      voterId,
      electionId
    });

    if (existingVote) {
      return res.status(400).json({ message: "User has already voted in this election" });
    }

    // Check if candidate exists
    const candidate = await Candidate.findById(candidateId);
    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    // Create vote
    const vote = new Vote({
      voterId,
      candidateId,
      electionId
    });

    await vote.save();

    // Increment candidate votes
    await Candidate.findByIdAndUpdate(
      candidateId,
      { $inc: { votes: 1 } }
    );

    // Update user hasVoted status
    await User.findByIdAndUpdate(voterId, { hasVoted: true });

    res.status(201).json({ message: "Vote cast successfully", vote });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Vote
exports.getVote = async (req, res) => {
  try {
    const vote = await Vote.findById(req.params.id)
      .populate("voterId", "name email")
      .populate("candidateId", "name party")
      .populate("electionId", "title");

    if (!vote) {
      return res.status(404).json({ message: "Vote not found" });
    }

    res.json(vote);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get User's Votes
exports.getUserVotes = async (req, res) => {
  try {
    const voterId = req.user.id;
    const votes = await Vote.find({ voterId })
      .populate("candidateId", "name party votes")
      .populate("electionId", "title description");

    res.json(votes);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Votes for an Election
exports.getElectionVotes = async (req, res) => {
  try {
    const votes = await Vote.find({ electionId: req.params.electionId })
      .populate("voterId", "name email")
      .populate("candidateId", "name party");

    res.json({
      message: `Total votes in election: ${votes.length}`,
      votes
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Vote (for admin/cancellation)
exports.deleteVote = async (req, res) => {
  try {
    const vote = await Vote.findByIdAndDelete(req.params.id);

    if (!vote) {
      return res.status(404).json({ message: "Vote not found" });
    }

    // Decrement candidate votes
    await Candidate.findByIdAndUpdate(
      vote.candidateId,
      { $inc: { votes: -1 } }
    );

    // Update user hasVoted status
    await User.findByIdAndUpdate(vote.voterId, { hasVoted: false });

    res.json({ message: "Vote deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Check if User Has Voted in Election
exports.checkUserVote = async (req, res) => {
  try {
    const voterId = req.user.id;
    const { electionId } = req.params;

    const vote = await Vote.findOne({ voterId, electionId });

    res.json({
      hasVoted: !!vote
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
