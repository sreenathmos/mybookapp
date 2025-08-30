import React, { useState } from "react";
import axios from "axios";

function BookSearch() {
  const [query, setQuery] = useState("");
  const [books, setBooks] = useState([]);

  const handleSearch = async () => {
    try {
      const res = await axios.get(
        `https://www.googleapis.com/books/v1/volumes?q=${query}`
      );
      setBooks(res.data.items || []);
    } catch (err) {
      console.log(err);
    }
  };

  const addToFavorites = (book) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) {
      alert("Please login first");
      return;
    }

    const favKey = `favorites_${loggedInUser.email}`;
    const favs = JSON.parse(localStorage.getItem(favKey)) || [];
    if (!favs.find(f => f.id === book.id)) {
      favs.push(book);
      localStorage.setItem(favKey, JSON.stringify(favs));
      alert("Added to favorites");
    }
  };

  return (
    <div className="p-4">
      <div className="flex gap-2 mb-4">
        <input type="text" value={query} onChange={e => setQuery(e.target.value)} placeholder="Search books" className="border p-2 flex-1" />
        <button onClick={handleSearch} className="bg-blue-500 text-white px-4 py-2 rounded" >  Search </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {books.map(book => (
          <div key={book.id} className="border p-2 rounded shadow">
            <img src={book.volumeInfo.imageLinks?.thumbnail || "https://via.placeholder.com/128x192"} alt={book.volumeInfo.title} className="mb-2"/>
            <h3 className="font-bold">{book.volumeInfo.title}</h3>
            <p>{book.volumeInfo.authors?.join(", ")}</p>
            <button onClick={() => addToFavorites(book)} className="mt-2 bg-green-500 text-white px-2 py-1 rounded"  > Add to Favorites </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BookSearch;
