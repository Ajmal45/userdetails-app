import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axios from 'axios';

function UserForm() {
  const [formData, setFormData] = useState({
    name: '',
    phoneNumber: '',
    address: '',
    pincode: ''
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError(null);
    try {
      await axios.post('http://localhost:5000/api/users', formData);
      navigate('/users');
    } catch (err) {
      setError('Failed to save user details. Please ensure the backend is running.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="glass-card">
      <h1>Register User</h1>
      <p className="subtitle">Enter your details below to get started</p>
      
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Full Name</label>
          <input 
            type="text" 
            name="name" 
            value={formData.name} 
            onChange={handleChange} 
            placeholder="Your name"
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Phone Number</label>
          <input 
            type="tel" 
            name="phoneNumber" 
            value={formData.phoneNumber} 
            onChange={handleChange} 
            placeholder="+91 0000000000"
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Address</label>
          <textarea 
            name="address" 
            value={formData.address} 
            onChange={handleChange} 
            placeholder="Enter your address"
            rows="3"
            required 
          />
        </div>
        
        <div className="form-group">
          <label>Pincode / Zip</label>
          <input 
            type="text" 
            name="pincode" 
            value={formData.pincode} 
            onChange={handleChange} 
            placeholder="Pin"
            required 
          />
        </div>

        {error && <div className="error-text">{error}</div>}

        <button type="submit" className="btn" disabled={isLoading}>
          {isLoading ? 'Saving...' : 'Submit Details'}
        </button>
        
        <Link to="/users" className="nav-link">
          View all registered users
        </Link>
      </form>
    </div>
  );
}

export default UserForm;
