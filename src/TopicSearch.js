import React, { useState } from 'react';
import './TopicSearch.css';

const topicsData = [
  { id: 1, name: 'Thermodynamics', category: 'Physics' },
  { id: 2, name: 'React Hooks', category: 'Web Development' },
  { id: 3, name: 'Machine Learning', category: 'AI' },
  { id: 4, name: 'Data Structures', category: 'Computer Science' },
  { id: 5, name: 'Quantum Physics', category: 'Physics' },
  { id: 6, name: 'Node.js', category: 'Web Development' }
];

function TopicSearch() {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredTopics = topicsData.filter(topic =>
    topic.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="topic-search-container">
      <h2>Topic Search</h2>
      <input
        type="text"
        className="search-input"
        placeholder="Search for topics..."
        onChange={event => setSearchTerm(event.target.value)}
      />
      <div className="topic-list">
        {filteredTopics.length > 0 ? (
          filteredTopics.map(topic => (
            <div key={topic.id} className="topic-card">
              <h3>{topic.name}</h3>
              <p>{topic.category}</p>
            </div>
          ))
        ) : (
          <p className="no-topics-found">No topics found</p>
        )}
      </div>
    </div>
  );
}

export default TopicSearch;