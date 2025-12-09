import { useState } from "react";
import { searchMovies, discoverMovies } from "../../services/APIService.js";
import FavoriteDelete from "./FavoriteDelete.jsx";
import { useAuthentication } from "../../services/authService.js";

export default function SearchMenu({ data, setData, favorites, refreshFilters } = {}) {
  const [optionYear, setOptionYear] = useState("");
  const [optionLang, setOptionLang] = useState("");
  const [optionGenre, setOptionGenre] = useState("");
  const [optionKey, setOptionKey] = useState("");
  const [query, setQuery] = useState("");
  const user = useAuthentication();

  function fetchSearch() {
    if ((!query || query.trim() === "") && !optionYear && !optionLang) return;
    searchMovies({
      query,
      year: optionYear || undefined,
      language: optionLang || undefined,
    }).then((r) => {
      if (!r) return;
      setData(r);
    });
  }

  function fetchDiscover() {
    discoverMovies({
      with_genres: optionGenre || undefined,
      with_keywords: optionKey || undefined,
      year: optionYear || undefined,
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
      <button onClick={() => fetchSearch()} disabled={!user || (!query && !optionYear && !optionLang)}>Search</button>

      <div className="menu">
        <div>
          <input type="text" placeholder="Search by release year..." value={optionYear} onChange={(l) => setOptionYear(l.target.value)} /> 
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
          <select
            value={optionGenre}
            onChange={(a) => setOptionGenre(a.target.value)}
            className="genre"
            id="genre"
            defaultValue={undefined}
          >
            <option value={undefined}>Choose a genre</option>
            <option value="28">Action</option>
            <option value="12">Adventure</option>
            <option value="35">Comedy</option>
            <option value="18">Drama</option>
            <option value="27">Horror</option>
            <option value="10749">Romance</option>
            <option value="14">Fantasy</option>
            <option value="878">Science Fiction</option>
            <option value="9648">Mystery</option>
            <option value="37">Western</option>
          </select>        
      </div>
      <div>
          <select
            value={optionGenre}
            onChange={(a) => setOptionKey(a.target.value)}
            className="keyword"
            id="keyword"
            defaultValue={undefined}
          >
            <option value={undefined}>Choose a topic</option>
            <option value="11195">Empire</option>
            <option value="11196">Rebellion</option>
            <option value="803">Androids</option>
            <option value="658">The Sea</option>
            <option value="6054">Friendship</option>
            <option value="10749">Romance</option>
            <option value="1605">New Love</option>
            <option value="207844">College Student</option>
            <option value="1462">Samurai</option>
            <option value="6148">Courtroom</option>
          </select>        
      </div>
      <button onClick={() => fetchDiscover()} disabled={!user || (!optionGenre && !optionKey && !optionYear && !optionLang)}>Recommend Me!</button>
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
