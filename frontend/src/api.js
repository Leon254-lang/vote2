import axios from "axios";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth endpoints
export const register = (name, email, password) =>
  api.post("/auth/register", { name, email, password });

export const login = (email, password) =>
  api.post("/auth/login", { email, password });

// Election endpoints
export const getAllElections = () => api.get("/elections");
export const getElectionById = (id) => api.get(`/elections/${id}`);
export const createElection = (data) => api.post("/elections", data);
export const updateElection = (id, data) => api.put(`/elections/${id}`, data);
export const deleteElection = (id) => api.delete(`/elections/${id}`);
export const updateElectionStatus = (id, status) =>
  api.put(`/elections/${id}/status`, { status });

// Candidate endpoints
export const getAllCandidates = () => api.get("/candidates");
export const getCandidatesByElection = (electionId) =>
  api.get(`/candidates/election/${electionId}`);
export const addCandidate = (data) => api.post("/candidates", data);
export const updateCandidate = (id, data) => api.put(`/candidates/${id}`, data);
export const deleteCandidate = (id) => api.delete(`/candidates/${id}`);
export const getElectionResults = (electionId) =>
  api.get(`/candidates/election/${electionId}/results`);

// Vote endpoints
export const castVote = (candidateId, electionId) =>
  api.post("/votes/cast", { candidateId, electionId });
export const getUserVotes = () => api.get("/votes/user/my-votes");
export const checkUserVote = (electionId) =>
  api.get(`/votes/election/${electionId}/check`);
export const getElectionVotes = (electionId) =>
  api.get(`/votes/election/${electionId}`);

export default api;
