import React, { useState, useEffect } from "react";

const API = "http://localhost/booklist-api/api.php";

function App() {
  const [books, setBooks] = useState([]);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [status, setStatus] = useState("Want to Read");

  useEffect(() => {
    fetchBooks();
  }, []);

  const fetchBooks = () => {
    fetch(API)
      .then((res) => res.json())
      .then((data) => setBooks(data));
  };

  const addBook = () => {
    if (!title || !author) return alert("Please fill in all fields");
    fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, author, status }),
    })
      .then((res) => res.json())
      .then(() => {
        fetchBooks();
        setTitle("");
        setAuthor("");
        setStatus("Want to Read");
      });
  };

  const deleteBook = (id) => {
    fetch(`${API}?id=${id}`, { method: "DELETE" })
      .then((res) => res.json())
      .then(() => fetchBooks());
  };

  return (
    <div style={{ maxWidth: "700px", margin: "40px auto", fontFamily: "Arial, sans-serif", padding: "0 20px" }}>
      <h1 style={{ textAlign: "center", color: "#333" }}>📚 My Book List</h1>

      {/* Add Book Form */}
      <div style={{ background: "#f5f5f5", padding: "20px", borderRadius: "8px", marginBottom: "30px" }}>
        <h2 style={{ marginTop: 0 }}>Add a Book</h2>
        <input
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
        />
        <input
          placeholder="Author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          style={{ width: "100%", padding: "8px", marginBottom: "10px", boxSizing: "border-box" }}
        >
          <option>Want to Read</option>
          <option>Reading</option>
          <option>Completed</option>
        </select>
        <button
          onClick={addBook}
          style={{ width: "100%", padding: "10px", background: "#4CAF50", color: "white", border: "none", borderRadius: "4px", cursor: "pointer", fontSize: "16px" }}
        >
          Add Book
        </button>
      </div>

      {/* Book List */}
      <h2>My Books ({books.length})</h2>
      {books.length === 0 && <p style={{ color: "#999" }}>No books yet. Add one above!</p>}
      {books.map((book) => (
        <div key={book.id} style={{ background: "white", border: "1px solid #ddd", padding: "15px", borderRadius: "8px", marginBottom: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <strong style={{ fontSize: "18px" }}>{book.title}</strong>
            <p style={{ margin: "4px 0", color: "#666" }}>by {book.author}</p>
            <span style={{ background: book.status === "Completed" ? "#4CAF50" : book.status === "Reading" ? "#2196F3" : "#FF9800", color: "white", padding: "2px 10px", borderRadius: "12px", fontSize: "13px" }}>
              {book.status}
            </span>
          </div>
          <button
            onClick={() => deleteBook(book.id)}
            style={{ background: "#f44336", color: "white", border: "none", padding: "8px 14px", borderRadius: "4px", cursor: "pointer" }}
          >
            Delete
          </button>
        </div>
      ))}
    </div>
  );
}

export default App; 