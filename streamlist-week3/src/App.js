import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import StreamList from './components/StreamList';
import Movies from './components/Movies';
import Cart from './components/Cart';
import About from './components/About';

const STORAGE_KEY = 'eztech_streamlist_items';

function App() {
  // Initialize StreamList state directly from localStorage so data persists across refreshes
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch (error) {
      console.error('Failed to read StreamList from localStorage:', error);
      return [];
    }
  });

  // Sync every state change (add, edit, delete, toggle) to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (error) {
      console.error('Failed to save StreamList to localStorage:', error);
    }
  }, [items]);

  const handleAddItem = (title, meta = {}) => {
    const trimmed = title.trim();
    if (!trimmed) return;

    const newItem = {
      id: Date.now() + Math.floor(Math.random() * 1000),
      title: trimmed,
      completed: false,
      source: meta.source || 'Manual',
      tmdbId: meta.tmdbId || null,
      releaseYear: meta.releaseYear || null,
      rating: meta.rating || null,
      createdAt: new Date().toISOString()
    };

    setItems((prev) => [newItem, ...prev]);
  };

  const handleToggleComplete = (id) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const handleEditItem = (id, updatedTitle) => {
    const trimmed = updatedTitle.trim();
    if (!trimmed) return;
    setItems((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, title: trimmed } : item
      )
    );
  };

  const handleDeleteItem = (id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCompleted = () => {
    setItems((prev) => prev.filter((item) => !item.completed));
  };

  return (
    <Router>
      <div className="app-shell">
        <Navbar itemCount={items.length} />
        <main className="main-content">
          <Routes>
            <Route
              path="/"
              element={
                <StreamList
                  items={items}
                  onAddItem={handleAddItem}
                  onToggleComplete={handleToggleComplete}
                  onEditItem={handleEditItem}
                  onDeleteItem={handleDeleteItem}
                  onClearCompleted={handleClearCompleted}
                />
              }
            />
            <Route
              path="/movies"
              element={
                <Movies
                  streamListItems={items}
                  onAddToStreamList={handleAddItem}
                />
              }
            />
            <Route path="/cart" element={<Cart />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;
