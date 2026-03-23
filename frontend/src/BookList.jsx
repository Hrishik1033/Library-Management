import React, { useEffect, useState } from 'react'
import axios from 'axios'

const BookList = () => {

  const [books, setBooks] = useState([])

  useEffect(() => {
    axios.get('http://localhost:3000/get-all')
      .then((res) => {
        setBooks(res.data.result)
      })
      .catch((err) => {
        console.log("Error fetching books:", err)
      })
  }, [])

  return (
    <div className="book-list-container">

      <h2 className="book-heading">My Book List</h2>

      {books.length > 0 ? (
        books.map((book) => (
          <div key={book._id} className="book-card">
            <p>
              <span className="book-title">{book.book_name}</span> by {book.author}
            </p>
          </div>
        ))
      ) : (
        <p className="empty-library">Your library is empty</p>
      )}

    </div>
  )
}

export default BookList