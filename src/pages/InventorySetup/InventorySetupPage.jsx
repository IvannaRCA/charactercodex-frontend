import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getCharacterById } from "../../api/apiCharacter";
import { getWeapons, getArmors, getObjects } from "../../api/apiCatalog";
import InventoryEditor from "../../components/InventoryEditor/InventoryEditor";
import Button from "../../components/Button/Button";
import "./InventorySetupPage.scss";

function InventorySetupPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [character, setCharacter] = useState(null);
  const [weapons, setWeapons] = useState([]);
  const [armors, setArmors] = useState([]);
  const [objects, setObjects] = useState([]);

  useEffect(() => {
    Promise.all([getCharacterById(id), getWeapons(), getArmors(), getObjects()]).then(
      ([characterData, weaponList, armorList, objectList]) => {
        setCharacter(characterData);
        setWeapons(weaponList);
        setArmors(armorList);
        setObjects(objectList);
      }
    );
  }, [id]);

  if (!character) return null;

  return (
    <div className="character-inventory-setup-page">
      <header>
        <h1>Equip {character.name}</h1>
        <p>Choose a starting weapon, armor, and gear before entering the codex.</p>
      </header>

      <InventoryEditor
        characterId={id}
        inventory={character.inventory}
        weapons={weapons}
        armors={armors}
        objects={objects}
        onUpdate={setCharacter}
      />

      <div className="character-inventory-setup-page__actions">
        <Button type="button" onClick={() => navigate(`/dashboard/characters/${id}`)}>
          Continue to character sheet
        </Button>
      </div>
    </div>
  );
}

export default InventorySetupPage;