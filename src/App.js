import { useState, useEffect } from 'react';
import './App.css';
import Form from './BookmarkForm/Form';
import List from './BookmarkList/List';

function App() {
  const [bookmarks, setBookmarks] = useState([]);
  const API_URL = "https://crudcrud.com/api/4200a2a57b364f85a0343cc2064ea891/bookmarks";

  useEffect(() => {
    fetch(API_URL)
      .then(res => res.json())
      .then(data => setBookmarks(data))
      .catch(err => console.error("Error fetching bookmarks:", err));
  }, []);

  const addBookmark = (bookmark) => {
    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(bookmark)
    })
    .then(res => res.json())
    .then(newBookmark => {
      setBookmarks([...bookmarks, newBookmark]);
    })
    .catch(err => console.error("Error adding bookmark:", err));
  };

  const deleteBookmark = (id) => {
    fetch(`${API_URL}/${id}`, {
      method: 'DELETE'
    })
    .then(() => {
      setBookmarks(bookmarks.filter(b => b._id !== id));
    })
    .catch(err => console.error("Error deleting bookmark:", err));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 animate-gradient flex items-center justify-center p-4">
      {/* Decorative background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-float" style={{animationDelay: '4s'}}></div>
      </div>

      {/* Main content */}
      <div className="relative z-10 w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-3 drop-shadow-lg">
            📚 Bookmarks
          </h1>
          <p className="text-blue-100 text-lg font-light">
            Save your favorite websites in style
          </p>
        </div>

        {/* Form Card */}
        <div className="backdrop-blur-lg bg-white/10 rounded-3xl shadow-2xl border border-white/20 p-8 transition-all duration-300">
          <Form onAddBookmark={addBookmark} />
        </div>

        {/* Bookmark List */}
        <List bookmarks={bookmarks} onDelete={deleteBookmark} />

        {/* Footer */}
        <p className="text-center text-white/70 text-sm mt-8 pb-4">
          ✨ Made with React & Tailwind CSS
        </p>
      </div>
    </div>
  );
}

export default App;
