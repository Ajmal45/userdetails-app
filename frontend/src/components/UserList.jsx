import React, { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function UserList() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:5000/api/users');
        setUsers(response.data);
      } catch (err) {
        setError('Failed to load users. Is the backend running?');
        console.error(err);
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchUsers();
  }, []);

  return (
    <div className="glass-card glass-card-wide">
      <h1>Registered Users</h1>
      <p className="subtitle">Tap on a user to view full details</p>
      
      {isLoading ? (
        <div className="loading">Loading heroes...</div>
      ) : error ? (
        <div className="error-text">{error}</div>
      ) : users.length === 0 ? (
        <p className="subtitle" style={{marginTop: '2rem'}}>No users registered yet.</p>
      ) : (
        <ul className="user-list">
          {users.map(user => (
            <li 
              key={user._id} 
              className="user-list-item"
              onClick={() => navigate(`/users/${user._id}`)}
            >
              <div>
                <h3>{user.name}</h3>
                <p>Phone: {user.phoneNumber}</p>
              </div>
              <div style={{ color: 'var(--accent-color)', fontWeight: 'bold' }}>
                &rarr;
              </div>
            </li>
          ))}
        </ul>
      )}

      <div style={{ marginTop: '2rem', textAlign: 'center' }}>
        <Link to="/" className="btn btn-secondary">
          &larr; Back to Registration
        </Link>
      </div>
    </div>
  );
}

export default UserList;
