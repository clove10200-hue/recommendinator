import { useState } from "react";
import { searchMovies } from "../../services/APIService.js";
import FavoriteDelete from "./FavoriteDelete.jsx";

export default function SearchMenu({ data, setData, favorites, refreshFilters } = {}) {
  const [optionGenre, setOptionGenre] = useState("");
  const [optionLang, setOptionLang] = useState("");
  const [query, setQuery] = useState("");

  function fetchData() {
    if ((!query || query.trim() === "") && !optionGenre && !optionLang) return;
    searchMovies({
      query,
      genre: optionGenre || undefined,
      language: optionLang || undefined,
    }).then((r) => {
      if (!r) return;
      setData(r);
    });
  }

  return (
    <div className="left">
      <h2>Search Menu</h2>
      <input type="text" placeholder="Search for a movie..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <button onClick={() => fetchData()}>Search</button>

      <div className="menu">
        <div>
          <select
            value={optionGenre}
            onChange={(a) => setOptionGenre(a.target.value)}
            className="genre"
            id="genre"
            defaultValue={undefined}
          >
            <option value={undefined}>Choose a genre</option>
            <option value="action">Action</option>
            <option value="horror">Horror</option>
            <option value="romance">Romance</option>
            <option value="sci-fi">Science Fiction</option>
          </select>
        </div>
        <div>
          <select
            value={optionLang}
            onChange={(b) => setOptionLang(b.target.value)}
            className="language"
            id="language"
            defaultValue={undefined}
          >
            <option value={undefined}>Choose a language</option>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="it">Italian</option>
          </select>
        </div>
      </div>
      <div>
        <h2>Favorites</h2>
        <div>
          {favorites &&
            favorites.map((f, i) => (
              <div className="in-fav" key={i}>
                <p>{f.name}</p>
                <img className="in-fav" src={`https://image.tmdb.org/t/p/w500${f.poster_path}`} alt="Movie Poster" />
                <FavoriteDelete favID={f.id} refreshFilters={refreshFilters} />
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
