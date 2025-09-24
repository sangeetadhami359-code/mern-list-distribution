import React, { useState } from 'react';
import api from '../api';

const countryCodes = [
  { code: '+1', name: 'USA' },
  { code: '+44', name: 'UK' },
  { code: '+91', name: 'India' },
  { code: '+61', name: 'Australia' },
  { code: '+49', name: 'Germany' },
  { code: '+81', name: 'Japan' },
  { code: '+86', name: 'China' },
  { code: '+33', name: 'France' },
  { code: '+55', name: 'Brazil' },
  { code: '+27', name: 'South Africa' },
];

const AddAgentForm = ({ onAgentAdded }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [countryCode, setCountryCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    const mobileNumber = `${countryCode}${phoneNumber}`;

    try {
      await api.post('/api/agents', { name, email, mobileNumber, password });
      setMessage(`Agent "${name}" created successfully!`);
      // Clear form
      setName('');
      setEmail('');
      setPassword('');
      setCountryCode('+1');
      setPhoneNumber('');
      if (onAgentAdded) onAgentAdded();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to add agent.');
    }
  };

  return (
    <div className="card">
      <h3>Add New Agent</h3>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Mobile Number</label>
          <div className="phone-input-group">
            <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)} required>
              {countryCodes.map((country) => (
                <option key={country.code} value={country.code}>
                  {country.code} ({country.name})
                </option>
              ))}
            </select>
            <input
              type="tel"
              placeholder="5551234567"
              value={phoneNumber}
              onChange={(e) => setPhoneNumber(e.target.value)}
              required
            />
          </div>
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </div>
        <button type="submit">Add Agent</button>
      </form>
    </div>
  );
};

export default AddAgentForm;