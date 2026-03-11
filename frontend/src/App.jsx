import React from "react";
import "./App.css";

const App = () => {
  const [user, setUser] = React.useState(null);

  React.useEffect(() => {
    const savedUser = localStorage.getItem("user");
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  return (
    <div className="app">
      <nav className="navbar">
        <h1>🇮🇳 Voting System</h1>
        {user && (
          <div className="user-info">
            <span>{user.name}</span>
            <button
              onClick={() => {
                localStorage.removeItem("token");
                localStorage.removeItem("user");
                setUser(null);
              }}
            >
              Logout
            </button>
          </div>
        )}
      </nav>
      <main className="main-content">
        {user ? (
          <div>
            <h2>Welcome, {user.name}</h2>
            <p>Elections management system coming soon...</p>
          </div>
        ) : (
          <div>
            <p>Please login to access the voting system</p>
          </div>
        )}
      </main>
    </div>
  );
};

export default App;
