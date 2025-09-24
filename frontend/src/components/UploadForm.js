import React, { useState } from 'react';
import api from '../api';

const UploadForm = ({ onUploadSuccess }) => {
  const [file, setFile] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    if (!file) {
      setError('Please select a file to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('file', file);

    try {
      const { data } = await api.post('/api/lists/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });
      setMessage(data.message);
      onUploadSuccess(); // Notify parent component
    } catch (err) {
      setError(err.response?.data?.message || 'File upload failed.');
    }
  };

  return (
    <div className="card">
      <h3>Upload and Distribute CSV</h3>
      {message && <p style={{ color: 'green' }}>{message}</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>CSV File</label>
          <input type="file" onChange={handleFileChange} accept=".csv" />
        </div>
        <button type="submit">Upload and Distribute</button>
      </form>
    </div>
  );
};

export default UploadForm;