import { useState } from "react";
import Select from "../Select/Select";
import TextField from "../TextField/TextField";
import Button from "../Button/Button";
import {
  equipWeapon,
  unequipWeapon,
  equipArmor,
  unequipArmor,
  addObject,
  removeObject,
  updateGold,
} from "../../api/apiCharacter";
import "./InventoryEditor.scss";

function InventoryEditor({ characterId, inventory, weapons, armors, objects, onUpdate }) {
  const [goldInput, setGoldInput] = useState(inventory?.gold ?? 0);
  const [objectToAdd, setObjectToAdd] = useState("");
  const [quantityToAdd, setQuantityToAdd] = useState(1);
  const [error, setError] = useState("");

  const weaponOptions = [{ id: "", name: "None equipped" }, ...weapons];
  const armorOptions = [{ id: "", name: "None equipped" }, ...armors];

  const runUpdate = async (apiCall) => {
    setError("");
    try {
      const updated = await apiCall();
      onUpdate(updated);
      return updated;
    } catch {
      setError("Something went wrong updating the inventory.");
      return null;
    }
  };

  const handleWeaponChange = (event) => {
    const weaponId = event.target.value;
    runUpdate(() => (weaponId ? equipWeapon(characterId, weaponId) : unequipWeapon(characterId)));
  };

  const handleArmorChange = (event) => {
    const armorId = event.target.value;
    runUpdate(() => (armorId ? equipArmor(characterId, armorId) : unequipArmor(characterId)));
  };

  const handleGoldBlur = () => {
    runUpdate(() => updateGold(characterId, Number(goldInput)));
  };

  const handleAddObject = async () => {
    if (!objectToAdd) return;
    const updated = await runUpdate(() => addObject(characterId, objectToAdd, Number(quantityToAdd)));
    if (updated) {
      setObjectToAdd("");
      setQuantityToAdd(1);
    }
  };

  const handleRemoveObject = (objectId) => {
    runUpdate(() => removeObject(characterId, objectId));
  };

  return (
    <div className="inventory-editor">
      {error && (
        <p className="inventory-editor__error" role="alert">
          {error}
        </p>
      )}

      <div className="inventory-editor__row">
        <Select
          id="weaponId"
          name="weaponId"
          label="Weapon"
          options={weaponOptions}
          value={inventory?.weaponId ?? ""}
          onChange={handleWeaponChange}
        />
        <Select
          id="armorId"
          name="armorId"
          label="Armor"
          options={armorOptions}
          value={inventory?.armorId ?? ""}
          onChange={handleArmorChange}
        />
        <TextField
          id="gold"
          name="gold"
          type="number"
          min="0"
          label="Gold"
          hideLabel={false}
          value={goldInput}
          onChange={(e) => setGoldInput(e.target.value)}
          onBlur={handleGoldBlur}
        />
      </div>

      <div className="inventory-editor__add-object">
        <Select
          id="objectToAdd"
          name="objectToAdd"
          label="Add object"
          options={objects}
          value={objectToAdd}
          onChange={(e) => setObjectToAdd(e.target.value)}
        />
        <TextField
          id="quantityToAdd"
          name="quantityToAdd"
          type="number"
          min="1"
          label="Quantity"
          hideLabel={false}
          value={quantityToAdd}
          onChange={(e) => setQuantityToAdd(e.target.value)}
        />
        <Button type="button" onClick={handleAddObject}>
          Add
        </Button>
      </div>

      {inventory?.objects?.length > 0 && (
        <ul className="inventory-editor__object-list">
          {inventory.objects.map((obj) => (
            <li key={obj.objectId}>
              <span>
                {obj.objectName} <em>x{obj.quantity}</em>
              </span>
              <button type="button" onClick={() => handleRemoveObject(obj.objectId)}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default InventoryEditor;