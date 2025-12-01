import { useState } from "react";

export default function SearchMenu({ data, setData }) {
  const [optionGenre, setOptionGenre] = useState("");
  const [optionLang, setOptionLang] = useState("");
  const [query, setQuery] = useState("");

  return (
    <div className="left">
      <h2>Search Menu</h2>
      <input type="text" placeholder="Search for a movie..." value={query} onChange={(e) => setQuery(e.target.value)} />
      <button
        onClick={() => {
          searchMovies({ query }).then((r) => {
            if (!r) return;
            setData(r);
          });
        }}
      >
        Search
      </button>

      <div className="menu">
        <div>
          <select value={optionGenre} onChange={(a) => setOptionGenre(a.target.value)} className="genre" id="genre">
            <option value="">Choose a genre</option>
            <option value="action">Action</option>
            <option value="horror">Horror</option>
            <option value="romance">Romance</option>
            <option value="sci-fi">Science Fiction</option>
          </select>
        </div>
        <div>
          <select value={optionLang} onChange={(b) => setOptionLang(b.target.value)} className="language" id="language">
            <option value="">Choose a language</option>
            <option value="en">English</option>
            <option value="fr">French</option>
            <option value="es">Spanish</option>
            <option value="it">Italian</option>
          </select>
        </div>
      </div>
    </div>
  );
}
