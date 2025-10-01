import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

const getFavoritesFromLocalStorage = () => {
  const favs = localStorage.getItem("favorites");
  return favs ? JSON.parse(favs) : [];
};

const saveFavoritesToLocalStorage = (favorites) => {
  localStorage.setItem("favorites", JSON.stringify(favorites));
};

export const Navbar = () => {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavoritesFromLocalStorage());
    window.addEventListener("storage", () => {
      setFavorites(getFavoritesFromLocalStorage());
    });
    return () => {
      window.removeEventListener("storage", () => {});
    };
  }, []);

  const removeFavorite = (id) => {
    const newFavs = favorites.filter((item) => item.id !== id);
    setFavorites(newFavs);
    saveFavoritesToLocalStorage(newFavs);
    window.dispatchEvent(new Event("storage"));
  };

  return (
    <nav className="navbar navbar-light bg-light">
      <div className="container">
        <Link to="/">
          <span className="navbar-brand mb-0 h1">
            <img
              src="https://m.media-amazon.com/images/I/81EQuc1SHkL.jpg"
              className="img-fluid"
              alt="Logo"
              style={{ maxHeight: "75px" }} 
            />
          </span>
        </Link>
        <div className="ml-auto d-flex align-items-center gap-3">
          <div className="dropdown">
            <button
              className="btn btn-primary dropdown-toggle"
              type="button"
              id="favoritesDropdown"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              data-bs-auto-close='false'
            >
              Favorites{" "}
              <span className="badge bg-dark">{favorites.length}</span>
            </button>
            <ul
              className="dropdown-menu dropdown-menu-end"
              aria-labelledby="favoritesDropdown"
            >
              {favorites.length === 0 ? (
                <li className="dropdown-item">(empty)</li>
              ) : (
                favorites.map((item, idx) => (
                  <li
                    className="dropdown-item d-flex justify-content-between align-items-center"
                    key={idx}
                  >
                    <span>{item.name}</span>
                    <button
                      className="btn btn-sm btn-outline-danger ms-2"
                      onClick={() => removeFavorite(item.id)}
                    >
                      <i className="fa fa-trash"></i>
                    </button>
                  </li>
                ))
              )}
            </ul>
          </div>
        </div>
      </div>
    </nav>
  );
};