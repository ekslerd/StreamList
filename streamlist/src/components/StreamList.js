import React, { useState } from 'react';
import './StreamList.css';

function StreamList() {
  const [userInput, setUserInput] = useState('');
  const [items, setItems] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [filter, setFilter] = useState('all'); // 'all' | 'active' | 'completed'

  // Add a new item to the list and clear input
  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = userInput.trim();
    if (!trimmed) return;

    const newItem = {
      id: Date.now(),
      text: trimmed,
      completed: false,
    };

    setItems((prevItems) => [newItem, ...prevItems]);
    setUserInput('');
  };

  // Toggle completed/watched status
  const handleToggleComplete = (id) => {
    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  // Delete an item
  const handleDelete = (id) => {
    setItems((prevItems) => prevItems.filter((item) => item.id !== id));
    if (editingId === id) {
      setEditingId(null);
      setEditText('');
    }
  };

  // Enter edit mode for a specific item
  const handleStartEdit = (item) => {
    setEditingId(item.id);
    setEditText(item.text);
  };

  // Save edited text
  const handleSaveEdit = (id) => {
    const trimmed = editText.trim();
    if (!trimmed) return;

    setItems((prevItems) =>
      prevItems.map((item) =>
        item.id === id ? { ...item, text: trimmed } : item
      )
    );
    setEditingId(null);
    setEditText('');
  };

  // Cancel editing
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  // Clear all completed items
  const handleClearCompleted = () => {
    setItems((prevItems) => prevItems.filter((item) => !item.completed));
  };

  // Derived counts & filtered list
  const completedCount = items.filter((item) => item.completed).length;
  const activeCount = items.length - completedCount;

  const filteredItems = items.filter((item) => {
    if (filter === 'active') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  return (
    <section className="streamlist-card">
      <div className="streamlist-header">
        <span className="material-symbols-outlined header-icon">movie_filter</span>
        <h1>My StreamList</h1>
        <p>Build and manage your personal movie &amp; TV watchlist.</p>
      </div>

      {/* Add Item Form */}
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
          <span className="material-symbols-outlined">add_circle</span>
          <span>Add</span>
        </button>
      </form>

      {/* Filter Tabs & Stats Bar */}
      {items.length > 0 && (
        <div className="streamlist-toolbar">
          <div className="filter-group" role="tablist" aria-label="Filter list">
            <button
              type="button"
              className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
              onClick={() => setFilter('all')}
            >
              All ({items.length})
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'active' ? 'active' : ''}`}
              onClick={() => setFilter('active')}
            >
              To Watch ({activeCount})
            </button>
            <button
              type="button"
              className={`filter-btn ${filter === 'completed' ? 'active' : ''}`}
              onClick={() => setFilter('completed')}
            >
              Watched ({completedCount})
            </button>
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              className="clear-completed-btn"
              onClick={handleClearCompleted}
            >
              <span className="material-symbols-outlined">cleaning_services</span>
              <span>Clear Watched</span>
            </button>
          )}
        </div>
      )}

      {/* Watchlist Items */}
      {filteredItems.length === 0 ? (
        <div className="empty-state">
          <span className="material-symbols-outlined empty-icon">theaters</span>
          <p>
            {items.length === 0
              ? 'Your StreamList is empty. Add a movie or show above to get started!'
              : 'No titles match this filter.'}
          </p>
        </div>
      ) : (
        <ul className="streamlist-items">
          {filteredItems.map((item) => (
            <li
              key={item.id}
              className={`streamlist-item ${item.completed ? 'completed' : ''}`}
            >
              {editingId === item.id ? (
                <div className="edit-row">
                  <input
                    type="text"
                    className="edit-input"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSaveEdit(item.id);
                      if (e.key === 'Escape') handleCancelEdit();
                    }}
                    autoFocus
                    aria-label="Edit title"
                  />
                  <div className="item-actions">
                    <button
                      type="button"
                      className="icon-btn save-btn"
                      onClick={() => handleSaveEdit(item.id)}
                      title="Save changes"
                      aria-label="Save changes"
                    >
                      <span className="material-symbols-outlined">check</span>
                    </button>
                    <button
                      type="button"
                      className="icon-btn cancel-btn"
                      onClick={handleCancelEdit}
                      title="Cancel edit"
                      aria-label="Cancel edit"
                    >
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="item-left">
                    <button
                      type="button"
                      className="icon-btn complete-btn"
                      onClick={() => handleToggleComplete(item.id)}
                      title={item.completed ? 'Mark as unwatched' : 'Mark as watched'}
                      aria-label={item.completed ? 'Mark as unwatched' : 'Mark as watched'}
                    >
                      <span className="material-symbols-outlined">
                        {item.completed ? 'check_circle' : 'radio_button_unchecked'}
                      </span>
                    </button>
                    <span className="item-text">{item.text}</span>
                    {item.completed && <span className="watched-badge">Watched</span>}
                  </div>

                  <div className="item-actions">
                    <button
                      type="button"
                      className="icon-btn edit-btn"
                      onClick={() => handleStartEdit(item)}
                      title="Edit title"
                      aria-label="Edit title"
                    >
                      <span className="material-symbols-outlined">edit</span>
                    </button>
                    <button
                      type="button"
                      className="icon-btn delete-btn"
                      onClick={() => handleDelete(item.id)}
                      title="Delete title"
                      aria-label="Delete title"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default StreamList;
