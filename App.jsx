import React, { useEffect, useState } from 'react';

const topics = ['React', 'JavaScript', 'HTML', 'CSS', 'React Router', 'Node.js', 'Git'];

export default function App() {
  const [query, setQuery] = useState('');
  const term = query.trim();
  const results = topics.filter(topic => topic.toLowerCase().includes(term.toLowerCase()));

  useEffect(() => {
    const previousTitle = document.title;
    document.title = term ? `Searching: ${term}` : 'Search Dashboard';
    return () => { document.title = previousTitle; };
  }, [term]);

  return (
    <main>
      <h1>Search Dashboard</h1>
      <label>Search topics <input type="search" value={query} onChange={event => setQuery(event.target.value)} /></label>
      <p>Current query: {query || '(empty)'}</p>
      <p role="status">{results.length ? `${results.length} result(s)` : 'No matching topics.'}</p>
      <ul>{results.map(topic => <li key={topic}>{topic}</li>)}</ul>
    </main>
  );
}
