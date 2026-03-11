const Election = require("../models/Election");
const Candidate = require("../models/Candidate");
const Vote = require("../models/Vote");

// Create Election
exports.createElection = async (req, res) => {
  try {
    const { title, description, startDate, endDate } = req.body;

    if (!title || !description || !startDate || !endDate) {
      return res.status(400).json({ message: "All fields are required" });
    }

    const election = new Election({
      title,
      description,
      startDate,
      endDate,
      status: "upcoming"
    });

    await election.save();
    res.status(201).json({ message: "Election created", election });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get All Elections
exports.getAllElections = async (req, res) => {
  try {
    const elections = await Election.find();
    res.json(elections);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Get Election by ID
exports.getElectionById = async (req, res) => {
  try {
    const election = await Election.findById(req.params.id);
    
    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    // Get candidates for this election
    const candidates = await Candidate.find({ electionId: req.params.id });
    
    res.json({ ...election.toObject(), candidates });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Election
exports.updateElection = async (req, res) => {
  try {
    const { title, description, startDate, endDate, status } = req.body;

    const election = await Election.findByIdAndUpdate(
      req.params.id,
      { title, description, startDate, endDate, status },
      { new: true }
    );

    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    res.json({ message: "Election updated", election });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Delete Election
exports.deleteElection = async (req, res) => {
  try {
    const election = await Election.findByIdAndDelete(req.params.id);

    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    // Also delete associated candidates and votes
    await Candidate.deleteMany({ electionId: req.params.id });
    await Vote.deleteMany({ electionId: req.params.id });

    res.json({ message: "Election deleted successfully" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Update Election Status
exports.updateElectionStatus = async (req, res) => {
  try {
    const { status } = req.body;
    
    const validStatuses = ["upcoming", "ongoing", "completed"];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: "Invalid status" });
    }

    const election = await Election.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    );

    if (!election) {
      return res.status(404).json({ message: "Election not found" });
    }

    res.json({ message: "Election status updated", election });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
