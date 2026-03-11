import React, { useEffect, useState } from "react";
import { getAllElections } from "../api";
import "./Elections.css";

const Elections = () => {
  const [elections, setElections] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchElections();
  }, []);

  const fetchElections = async () => {
    try {
      const response = await getAllElections();
      setElections(response.data);
    } catch (err) {
      setError("Failed to fetch elections");
    } finally {
      setLoading(false);
    }
  };

  const getStatusBadge = (status) => {
    const colors = {
      upcoming: "#ffc107",
      ongoing: "#28a745",
      completed: "#dc3545"
    };
    return <span style={{ color: colors[status] }}>{status.toUpperCase()}</span>;
  };

  if (loading) return <div className="loading">Loading elections...</div>;
  if (error) return <div className="error">{error}</div>;

  return (
    <div className="elections-container">
      <h2>Elections</h2>
      {elections.length === 0 ? (
        <p>No elections available</p>
      ) : (
        <div className="elections-grid">
          {elections.map((election) => (
            <div key={election._id} className="election-card">
              <h3>{election.title}</h3>
              <p>{election.description}</p>
              <p>
                <strong>Status:</strong> {getStatusBadge(election.status)}
              </p>
              <p>
                <strong>Start:</strong> {new Date(election.startDate).toLocaleDateString()}
              </p>
              <p>
                <strong>End:</strong> {new Date(election.endDate).toLocaleDateString()}
              </p>
              <button>View Details</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Elections;
