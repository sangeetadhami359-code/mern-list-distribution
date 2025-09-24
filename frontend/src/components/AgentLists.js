import React from 'react';

const AgentLists = ({ lists }) => {
  if (!lists || lists.length === 0) {
    return <p>No lists have been distributed yet. Upload a CSV to begin.</p>;
  }

  return (
    <div>
      {lists.map(({ agent, items }) => (
        <div key={agent._id} className="agent-card">
          <h3>{agent.name} ({agent.email})</h3>
          <table className="item-table">
            <thead>
              <tr>
                <th>First Name</th>
                <th>Phone</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {items.map((item) => (
                <tr key={item._id}>
                  <td>{item.firstName}</td>
                  <td>{item.phone}</td>
                  <td>{item.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {items.length === 0 && <p>No items assigned.</p>}
        </div>
      ))}
    </div>
  );
};

export default AgentLists;