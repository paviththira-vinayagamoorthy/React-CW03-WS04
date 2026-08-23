import { useEffect, useState } from "react";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://api.github.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        setError(error.message);
        setLoading(false);
      });
  }, []);

  return (
    <div className="app">
      <h1>🐙 GitHub Users</h1>

      {loading && <p className="message">Loading users...</p>}

      {error && <p className="error">{error}</p>}

      <div className="user-grid">
        {users.map((user) => (
          <div className="user-card" key={user.id}>
            <img
              src={user.avatar_url}
              alt={user.login}
            />

            <h2>{user.login}</h2>

            <a
              href={user.html_url}
              target="_blank"
              rel="noreferrer"
            >
              View Profile
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;