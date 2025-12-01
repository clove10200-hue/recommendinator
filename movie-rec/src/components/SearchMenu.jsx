import { useState } from "react";

export default function SearchMenu() {
  const [optionGenre, setOptionGenre] = useState("");
  const [optionLang, setOptionLang] = useState("");
  return (
    <div className="left">
      <h2>Search Menu</h2>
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
