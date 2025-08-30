import React, { useState, useEffect } from "react";

function Favourites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) return;

    const favKey = `favorites_${loggedInUser.email}`;
    const favs = JSON.parse(localStorage.getItem(favKey)) || [];
    setFavorites(favs);
  }, []);

  const removeFavorite = (id) => {
    const loggedInUser = JSON.parse(localStorage.getItem("loggedInUser"));
    if (!loggedInUser) return;

    const favKey = `favorites_${loggedInUser.email}`;
    const updated = favorites.filter(f => f.id !== id);
    setFavorites(updated);
    localStorage.setItem(favKey, JSON.stringify(updated));
  };

  return (
    <div className="p-4">
      <h2 className="text-xl mb-4">Favorites</h2>
      {favorites.length === 0 && <p>No favorites added yet.</p>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {favorites.map(book => (
          <div key={book.id} className="border p-2 rounded shadow">
            <img src={book.volumeInfo.imageLinks?.thumbnail || "https://via.placeholder.com/128x192"} alt={book.volumeInfo.title} className="mb-2" />
            <h3 className="font-bold">{book.volumeInfo.title}</h3>
            <p>{book.volumeInfo.authors?.join(", ")}</p>
            <button onClick={() => removeFavorite(book.id)}   className="mt-2 bg-red-500 text-white px-2 py-1 rounded" >  Remove </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favourites;
