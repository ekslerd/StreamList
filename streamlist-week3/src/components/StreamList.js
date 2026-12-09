import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const FILTER_STORAGE_KEY = 'eztech_streamlist_filter';
const DRAFT_STORAGE_KEY = 'eztech_streamlist_draft';

function StreamList({
  items,
  onAddItem,
  onToggleComplete,
  onEditItem,
  onDeleteItem,
  onClearCompleted
}) {
  // Persist unsaved input draft and active filter in localStorage
  const [inputValue, setInputValue] = useState(() => {
    return localStorage.getItem(DRAFT_STORAGE_KEY) || '';
  });

  const [filter, setFilter] = useState(() => {
    return localStorage.getItem(FILTER_STORAGE_KEY) || 'all';
  });

  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');

  useEffect(() => {
    localStorage.setItem(DRAFT_STORAGE_KEY, inputValue);
  }, [inputValue]);

  useEffect(() => {
    localStorage.setItem(FILTER_STORAGE_KEY, filter);
  }, [filter]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!inputValue.trim()) return;
    onAddItem(inputValue, { source: 'Manual' });
    setInputValue('');
    localStorage.removeItem(DRAFT_STORAGE_KEY);
  };

  const startEditing = (item) => {
    setEditingId(item.id);
    setEditText(item.title);
  };

  const saveEdit = (id) => {
    if (editText.trim()) {
      onEditItem(id, editText);
    }
    setEditingId(null);
    setEditText('');
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditText('');
  };

  const filteredItems = items.filter((item) => {
    if (filter === 'active') return !item.completed;
    if (filter === 'completed') return item.completed;
    return true;
  });

  const completedCount = items.filter((item) => item.completed).length;

  return (
    <section className="page-container">
      <div className="page-header">
        <div>
          <h1>My StreamList</h1>
          <p className="subtitle">
            Add, edit, complete, or remove movies and shows. Every action is automatically saved to{' '}
            <code>localStorage</code>.
          </p>
        </div>
        <Link to="/movies" className="btn btn-secondary">
          <span className="material-symbols-outlined">movie</span>
          Browse TMDB Movies
        </Link>
      </div>

      <form className="stream-form" onSubmit={handleSubmit}>
        <input
          type="text"
          className="text-input"
          placeholder="Add a movie or show to your StreamList..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          aria-label="Movie or show title"
        />
        <button type="submit" className="btn btn-primary">
          <span className="material-symbols-outlined">add</span>
          Add Title
        </button>
      </form>

      <div className="toolbar">
        <div className="filter-group" role="tablist" aria-label="Filter StreamList">
          {['all', 'active', 'completed'].map((tab) => (
            <button
              key={tab}
              type="button"
              className={`filter-btn ${filter === tab ? 'active' : ''}`}
              onClick={() => setFilter(tab)}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>

        <div className="stats-bar">
          <span>
            {items.length} total &bull; {completedCount} watched
          </span>
          {completedCount > 0 && (
            <button type="button" className="btn-link danger" onClick={onClearCompleted}>
              Clear Watched
            </button>
          )}
        </div>
      </div>

      {filteredItems.length === 0 ? (
        <div className="empty-state">
          <span className="material-symbols-outlined empty-icon">live_tv</span>
          <h3>No titles in this view</h3>
          <p>
            Add a title above or search live titles on the <Link to="/movies">Movies</Link> page.
          </p>
        </div>
      ) : (
        <ul className="stream-list">
          {filteredItems.map((item) => (
            <li key={item.id} className={`stream-item ${item.completed ? 'completed' : ''}`}>
              <button
                type="button"
                className="icon-btn check-btn"
                onClick={() => onToggleComplete(item.id)}
                title={item.completed ? 'Mark as unwatched' : 'Mark as watched'}
                aria-label={item.completed ? 'Mark as unwatched' : 'Mark as watched'}
              >
                <span className="material-symbols-outlined">
                  {item.completed ? 'check_circle' : 'radio_button_unchecked'}
                </span>
              </button>

              <div className="item-body">
                {editingId === item.id ? (
                  <div className="edit-row">
                    <input
                      type="text"
                      className="text-input edit-input"
                      value={editText}
                      onChange={(e) => setEditText(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter') saveEdit(item.id);
                        if (e.key === 'Escape') cancelEdit();
                      }}
                      autoFocus
                    />
                    <button
                      type="button"
                      className="icon-btn save-btn"
                      onClick={() => saveEdit(item.id)}
                      title="Save"
                    >
                      <span className="material-symbols-outlined">check</span>
                    </button>
                    <button
                      type="button"
                      className="icon-btn"
                      onClick={cancelEdit}
                      title="Cancel"
                    >
                      <span className="material-symbols-outlined">close</span>
                    </button>
                  </div>
                ) : (
                  <>
                    <span className="item-title">{item.title}</span>
                    <div className="item-meta">
                      <span className={`tag ${item.source === 'TMDB' ? 'tag-accent' : ''}`}>
                        {item.source || 'Manual'}
                      </span>
                      {item.releaseYear && <span className="meta-text">{item.releaseYear}</span>}
                      {item.rating && <span className="meta-text">&#9733; {item.rating}</span>}
                    </div>
                  </>
                )}
              </div>

              {editingId !== item.id && (
                <div className="item-actions">
                  <button
                    type="button"
                    className="icon-btn"
                    onClick={() => startEditing(item)}
                    title="Edit title"
                    aria-label="Edit title"
                  >
                    <span className="material-symbols-outlined">edit</span>
                  </button>
                  <button
                    type="button"
                    className="icon-btn delete-btn"
                    onClick={() => onDeleteItem(item.id)}
                    title="Delete title"
                    aria-label="Delete title"
                  >
                    <span className="material-symbols-outlined">delete</span>
                  </button>
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}

export default StreamList;
