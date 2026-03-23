import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import './App.css'
// --- Navbar Component (Visible on all pages) ---
const Navbar = () => (
  <nav className="navbar">
    <Link to="/" style={{ marginRight: '20px' }}>View Books</Link>
    <Link to="/add" style={{ marginRight: '20px' }}>Add New Book</Link>
    <Link to="/search">Search Book</Link>
  </nav>
);

// --- View Books Component ---
const BookList = () => {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/get-all')
      .then((res) => setBooks(res.data.result))
      .catch((err) => console.log("Error fetching books:", err));
  }, []);

  return (
    <div>
      <h2>My Book List</h2>

      {books.length > 0 ? (
        books.map((book) => (
          <div key={book._id} style={{ borderBottom: '1px solid #ccc', margin: '10px 0' }}>
            <p>
              <strong>{book.book_name}</strong> by {book.author}
            </p>
          </div>
        ))
      ) : (
        <p>No books found.</p>
      )}
    </div>
  );
};

// --- Add Book Component ---
const AddBook = () => {
  const [bookName, setBookName] = useState('');
  const [author, setAuthor] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await axios.post('http://localhost:3000/add', {
        book_name: bookName,
        author: author
      });

      if (response.status === 201) {
        alert('Book added to your library');
        navigate('/');
      }
    } catch (err) {
      console.error("Error adding book:", err);
      alert("Failed to add book");
    }
  };

  return (
    <div>
      <h2>Add a New Book</h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Book Name"
            value={bookName}
            onChange={(e) => setBookName(e.target.value)}
            required
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <input
            type="text"
            placeholder="Author Name"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        <button type="submit">Submit Book</button>
      </form>
    </div>
  );
};

// --- Search Book Component ---
const SearchBook = () => {
  const [bookName, setBookName] = useState('');
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.get(`http://localhost:3000/search?book_name=${bookName}`);

      if (res.data.book) {
        setResult(res.data.book);
        setMessage('');
      } else {
        setResult(null);
        setMessage(res.data.message);
      }

    } catch (err) {
      console.log("Error searching book:", err);
      setMessage("Error searching book");
    }
  };

  return (
    <div>
      <h2>Search Book</h2>

      <form onSubmit={handleSearch}>
        <input
          type="text"
          placeholder="Enter Book Name"
          value={bookName}
          onChange={(e) => setBookName(e.target.value)}
          style={{ marginRight: '10px' }}
        />

        <button type="submit">Search</button>
      </form>

      {result && (
        <div style={{ marginTop: '20px', borderBottom: '1px solid #ccc' }}>
          <p><strong>{result.book_name}</strong></p>
          <p>Author: {result.author}</p>
        </div>
      )}

      {message && <p>{message}</p>}
    </div>
  );
};

// --- Main App Component ---
function App() {
  return (
    <Router>
      <div className="App" style={{ padding: '20px' }}>
        <h1>Library Management</h1>

        <Navbar />

        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/add" element={<AddBook />} />
          <Route path="/search" element={<SearchBook />} />
        </Routes>

      </div>
    </Router>
  );
}

export default App;