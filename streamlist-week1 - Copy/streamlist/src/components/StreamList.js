import React, { useState } from 'react';
import './StreamList.css';

function StreamList() {
  const [userInput, setUserInput] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmedInput = userInput.trim();

    if (!trimmedInput) return;

    // Display user input in the browser console
    console.log('StreamList Input:', trimmedInput);

    // Clear input field after submission
    setUserInput('');
  };

  return (
    <section className="streamlist-card">
      <div className="streamlist-header">
        <span className="material-symbols-outlined header-icon">movie_filter</span>
        <h1>My StreamList</h1>
        <p>Add movies or shows you want to watch next. Submitted items log to the console.</p>
      </div>

      <form className="streamlist-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="streamlist-input"
          placeholder="Enter a movie or TV show title..."
          value={userInput}
          onChange={(e) => setUserInput(e.target.value)}
          aria-label="Movie or TV show title"
        />
        <button type="submit" className="streamlist-button">
          <span className="material-symbols-outlined">add</span>
          <span>Add</span>
        </button>
      </form>
    </section>
  );
}

export default StreamList;
