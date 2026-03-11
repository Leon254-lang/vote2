const Candidate = require("../models/Candidate");
const Election = require("../models/Election");

// Add Candidate to Election
exports.addCandidate = async (req, res) => {
  try {
    const { name, party, electionId } = req.body;

    if (!name || !party || !electionId) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Check if election exists
    const election = await Election.findById(electionId);
    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    const candidate = new Candidate({
      name,
      party,
      electionId,
      votes: 0
    });

    await candidate.save();
    res.status(201).json({ message: "Candidate added", candidate });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Candidates
exports.getAllCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find().populate("electionId", "title");
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Candidates by Election
exports.getCandidatesByElection = async (req, res) => {
  try {
    const candidates = await Candidate.find({ electionId: req.params.electionId });
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Candidate by ID
exports.getCandidateById = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    res.json(candidate);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Candidate
exports.updateCandidate = async (req, res) => {
  try {
    const { name, party } = req.body;

    const candidate = await Candidate.findByIdAndUpdate(
      req.params.id,
      { name, party },
      { new: true }
    );

    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    res.json({ message: "Candidate updated", candidate });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Candidate
exports.deleteCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findByIdAndDelete(req.params.id);

    if (!candidate) {
      return res.status(404).json({ message: "Candidate not found" });
    }

    res.json({ message: "Candidate deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Results for an Election
exports.getElectionResults = async (req, res) => {
  try {
    const candidates = await Candidate.find({ electionId: req.params.electionId });
    
    if (candidates.length === 0) {
      return res.status(404).json({ message: "No candidates found" });
    }

    // Sort by votes in descending order
    candidates.sort((a, b) => b.votes - a.votes);

    res.json({
      message: "Election results",
      results: candidates
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
