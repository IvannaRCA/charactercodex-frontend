import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getCharacters } from "../../api/apiCharacter";
import "./CharactersListPage.scss";

function CharactersListPage() {
  const [characters, setCharacters] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    getCharacters()
      .then(setCharacters)
      .finally(() => setIsLoading(false));
  }, []);

  return (
    <div className="characters-list-page">
      <header className="characters-list-page__header">
        <div>
          <h1>Your characters</h1>
          <p>Every legend you've archived so far.</p>
        </div>
        <Link to="/dashboard/characters/new" className="characters-list-page__new">
          + New character
        </Link>
      </header>

      {!isLoading && characters.length === 0 && (
        <div className="characters-list-page__empty">
          <h2>No characters yet</h2>
          <p>Forge your first character to begin your codex.</p>
        </div>
      )}

      <div className="characters-list-page__grid">
        {characters.map((character) => (
          <Link
            key={character.id}
            to={`/dashboard/characters/${character.id}`}
            className="character-card"
          >
            <span className="character-card__level">Lvl {character.level}</span>
            <h2>{character.name}</h2>
            <p>
              {character.raceName} · {character.className}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
}

export default CharactersListPage;