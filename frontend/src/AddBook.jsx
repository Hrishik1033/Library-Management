import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const AddBook = () => {
  const [bookName, setBookName] = useState('');
  const [author, setAuthor] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      // Sending data to your backend API
      await axios.post('http://localhost:3000/add', {
        book_name: bookName,
        author: author
      });
      
      alert('Book added to your library');
      navigate('/'); // Go back to Home/List page
    } catch (err) {
      console.error("Error:", err);
      alert("Failed to add book. Is the server running?");
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2>Add a New Book</h2>
      <form onSubmit={handleSubmit}>
        <input 
          type="text" 
          placeholder="Book Name" 
          value={bookName}
          onChange={(e) => setBookName(e.target.value)}
          required 
          style={{ display: 'block', margin: '10px 0', padding: '8px' }}
        />
        <input 
          type="text" 
          placeholder="Author Name" 
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          required 
          style={{ display: 'block', margin: '10px 0', padding: '8px' }}
        />
        <button type="submit" style={{ padding: '10px 20px', cursor: 'pointer' }}>
          Add to Library
        </button>
      </form>
    </div>
  );
};

export default AddBook;