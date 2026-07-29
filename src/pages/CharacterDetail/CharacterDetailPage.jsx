import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import { getCharacterById, deleteCharacter } from "../../api/apiCharacter";
import { getModifier, formatModifier } from "../../utils/abilityModifier";
import "./CharacterDetailPage.scss";

const ATTRIBUTE_LABELS = [
  { key: "strength", label: "STR" },
  { key: "dexterity", label: "DEX" },
  { key: "constitution", label: "CON" },
  { key: "intelligence", label: "INT" },
  { key: "wisdom", label: "WIS" },
  { key: "charisma", label: "CHA" },
];

function CharacterDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getCharacterById(id)
      .then(setCharacter)
      .catch(() => setError("Could not load this character."))
      .finally(() => setIsLoading(false));
  }, [id]);

  const handleDelete = async () => {
    if (!window.confirm(`Delete ${character.name}? This cannot be undone.`)) return;
    await deleteCharacter(id);
    navigate("/dashboard/characters");
  };

  if (isLoading) return null;
  if (error) return <p role="alert">{error}</p>;
  if (!character) return null;

  return (
    <div className="character-detail-page">
      <header className="character-detail-page__header">
        <div>
          <span className="character-detail-page__level">Level {character.level}</span>
          <h1>{character.name}</h1>
          <p>
            {character.raceName} · {character.className} · AC {character.armorClass}
          </p>
        </div>
        <div className="character-detail-page__actions">
          <Link to={`/dashboard/characters/${id}/edit`} className="character-detail-page__edit">
            Edit
          </Link>
          <button type="button" onClick={handleDelete} className="character-detail-page__delete">
            Delete
          </button>
        </div>
      </header>

      <section className="character-detail-page__attributes">
        {ATTRIBUTE_LABELS.map((attr) => {
          const value = character[attr.key];
          const modifier = getModifier(value);
          return (
            <div key={attr.key} className="stat-badge">
              <span className="stat-badge__label">{attr.label}</span>
              <span className="stat-badge__value">{value}</span>
              <span className="stat-badge__modifier">{formatModifier(modifier)}</span>
            </div>
          );
        })}
      </section>

      {(character.description || character.history) && (
        <section className="character-detail-page__panel">
          {character.description && (
            <>
              <h2>Description</h2>
              <p>{character.description}</p>
            </>
          )}
          {character.history && (
            <>
              <h2>History</h2>
              <p>{character.history}</p>
            </>
          )}
        </section>
      )}

      <section className="character-detail-page__panel">
        <h2>Inventory</h2>
        <div className="character-detail-page__inventory-grid">
          <div>
            <span className="character-detail-page__label">Weapon</span>
            <p>{character.inventory?.weaponName ?? "None equipped"}</p>
          </div>
          <div>
            <span className="character-detail-page__label">Armor</span>
            <p>{character.inventory?.armorName ?? "None equipped"}</p>
          </div>
          <div>
            <span className="character-detail-page__label">Gold</span>
            <p>{character.inventory?.gold ?? 0} gp</p>
          </div>
        </div>

        {character.inventory?.objects?.length > 0 && (
          <ul className="character-detail-page__object-list">
            {character.inventory.objects.map((obj) => (
              <li key={obj.objectId}>
                {obj.objectName} <span>x{obj.quantity}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      {character.spells?.length > 0 && (
        <section className="character-detail-page__panel">
          <h2>Spells</h2>
          <ul className="character-detail-page__spell-list">
            {character.spells.map((spell) => (
              <li key={spell.id}>{spell.name}</li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}

export default CharacterDetailPage;