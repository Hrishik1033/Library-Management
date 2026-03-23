import React, { useState } from 'react';
import axios from 'axios';

const SearchBook = () => {
  const [bookName, setBookName] = useState('');
  const [result, setResult] = useState(null);
  const [message, setMessage] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.get(
        `http://localhost:3000/search?book_name=${bookName}`
      );

      if (res.data.book) {
        setResult(res.data.book);
        setMessage('');
      } else {
        setResult(null);
        setMessage(res.data.message);
      }

    } catch (err) {
      console.log("Search error:", err);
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
        />

        <br />

        <button type="submit">Search</button>
      </form>

      {result && (
        <div className="search-result">
          <p><strong>{result.book_name}</strong></p>
          <p>Author: {result.author}</p>
        </div>
      )}

      {message && <p>{message}</p>}
    </div>
  );
};

export default SearchBook;