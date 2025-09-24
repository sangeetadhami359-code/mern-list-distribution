import React, { useState, useEffect, useCallback } from 'react';
import AddAgentForm from '../components/AddAgentForm';
import UploadForm from '../components/UploadForm';
import AgentLists from '../components/AgentLists';
import api from '../api';

const Dashboard = () => {
  const [lists, setLists] = useState([]);
  const [refreshKey, setRefreshKey] = useState(0); // Used to trigger re-fetch

  const fetchLists = useCallback(async () => {
    try {
      const { data } = await api.get('/api/lists');
      setLists(data);
    } catch (error) {
      console.error('Failed to fetch lists', error);
    }
  }, []);

  useEffect(() => {
    fetchLists();
  }, [fetchLists, refreshKey]);

  const handleUploadSuccess = () => {
    setRefreshKey(oldKey => oldKey + 1); // Increment key to trigger useEffect
  };

  return (
    <div className="container">
      <div className="dashboard-grid">
        <div>
          <AddAgentForm onAgentAdded={handleUploadSuccess} />
          <UploadForm onUploadSuccess={handleUploadSuccess} />
        </div>
        <div className="agent-list-container">
          <h2>Distributed Lists</h2>
          <AgentLists lists={lists} />
        </div>
      </div>
    </div>
  );
};

export default Dashboard;