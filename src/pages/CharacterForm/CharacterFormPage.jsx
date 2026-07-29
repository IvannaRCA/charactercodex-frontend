import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "../../hooks/useForm";
import {
  getRaces,
  getClasses,
  getSpells,
  getWeapons,
  getArmors,
  getObjects,
} from "../../api/apiCatalog";
import {
  createCharacter,
  updateCharacter,
  getCharacterById,
  addSpell,
  removeSpell,
} from "../../api/apiCharacter";
import { extractErrorMessage } from "../../utils/extractErrorMessage";
import { isSpellcasterClassName } from "../../constants/spellcasterClasses";
import { getModifier } from "../../utils/abilityModifier";
import { STAT_KEYS, STAT_MIN, STAT_MAX, TOTAL_POINTS } from "../../constants/pointBuy";
import TextField from "../../components/TextField/TextField";
import TextArea from "../../components/TextArea/TextArea";
import Select from "../../components/Select/Select";
import MultiSelectList from "../../components/MultiSelectList/MultiSelectList";
import StatAllocator from "../../components/StatAllocator/StatAllocator";
import InventoryEditor from "../../components/InventoryEditor/InventoryEditor";
import Button from "../../components/Button/Button";
import "./CharacterFormPage.scss";

const ATTRIBUTES = [
  { name: "strength", label: "Strength" },
  { name: "dexterity", label: "Dexterity" },
  { name: "constitution", label: "Constitution" },
  { name: "intelligence", label: "Intelligence" },
  { name: "wisdom", label: "Wisdom" },
  { name: "charisma", label: "Charisma" },
];

const INITIAL_VALUES = {
  name: "",
  level: 1,
  raceId: "",
  classId: "",
  strength: STAT_MIN,
  constitution: STAT_MIN,
  dexterity: STAT_MIN,
  intelligence: STAT_MIN,
  wisdom: STAT_MIN,
  charisma: STAT_MIN,
  description: "",
  history: "",
};

function CharacterFormPage() {
  const { id } = useParams();
  const isEditMode = Boolean(id);
  const navigate = useNavigate();

  const { values, handleChange, reset } = useForm(INITIAL_VALUES);

  const [races, setRaces] = useState([]);
  const [classes, setClasses] = useState([]);
  const [spells, setSpells] = useState([]);
  const [weapons, setWeapons] = useState([]);
  const [armors, setArmors] = useState([]);
  const [objects, setObjects] = useState([]);

  const [selectedSpellIds, setSelectedSpellIds] = useState([]);
  const [originalSpellIds, setOriginalSpellIds] = useState([]);
  const [character, setCharacter] = useState(null);

  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(isEditMode);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([getRaces(), getClasses(), getSpells(), getWeapons(), getArmors(), getObjects()])
      .then(([raceList, classList, spellList, weaponList, armorList, objectList]) => {
        setRaces(raceList);
        setClasses(classList);
        setSpells(spellList);
        setWeapons(weaponList);
        setArmors(armorList);
        setObjects(objectList);

        if (isEditMode) {
          return getCharacterById(id).then((data) => {
            setCharacter(data);
            reset({
              name: data.name,
              level: data.level,
              raceId: data.raceId,
              classId: data.classId,
              strength: data.strength,
              constitution: data.constitution,
              dexterity: data.dexterity,
              intelligence: data.intelligence,
              wisdom: data.wisdom,
              charisma: data.charisma,
              description: data.description ?? "",
              history: data.history ?? "",
            });
            const spellIds = data.spells?.map((s) => s.id) ?? [];
            setSelectedSpellIds(spellIds);
            setOriginalSpellIds(spellIds);
          });
        }
      })
      .catch(() => setError("Could not load character data. Please refresh."))
      .finally(() => setIsLoading(false));
  }, [id]);

  const selectedClassName = useMemo(() => {
    return classes.find((c) => c.id === values.classId)?.name;
  }, [classes, values.classId]);

  const canHaveSpells = isSpellcasterClassName(selectedClassName);

  const remainingPoints =
    TOTAL_POINTS - STAT_KEYS.reduce((sum, key) => sum + (Number(values[key]) - STAT_MIN), 0);

  const incrementStat = (key) => {
    if (remainingPoints <= 0 || Number(values[key]) >= STAT_MAX) return;
    handleChange({ target: { name: key, value: Number(values[key]) + 1 } });
  };

  const decrementStat = (key) => {
    if (Number(values[key]) <= STAT_MIN) return;
    handleChange({ target: { name: key, value: Number(values[key]) - 1 } });
  };

  const toggleSpell = (spellId) => {
    setSelectedSpellIds((prev) =>
      prev.includes(spellId) ? prev.filter((sid) => sid !== spellId) : [...prev, spellId]
    );
  };

  const syncSpells = async (characterId) => {
    if (!canHaveSpells) return;
    const toAdd = selectedSpellIds.filter((sid) => !originalSpellIds.includes(sid));
    const toRemove = originalSpellIds.filter((sid) => !selectedSpellIds.includes(sid));

    for (const spellId of toAdd) await addSpell(characterId, spellId);
    for (const spellId of toRemove) await removeSpell(characterId, spellId);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    const armorClass = 10 + getModifier(values.dexterity);

    const payload = {
      name: values.name,
      level: Number(values.level),
      armorClass,
      raceId: values.raceId,
      classId: values.classId,
      strength: Number(values.strength),
      constitution: Number(values.constitution),
      dexterity: Number(values.dexterity),
      intelligence: Number(values.intelligence),
      wisdom: Number(values.wisdom),
      charisma: Number(values.charisma),
      description: values.description,
      history: values.history,
    };

    try {
      if (isEditMode) {
        await updateCharacter(id, payload);
        await syncSpells(id);
        navigate(`/dashboard/characters/${id}`);
      } else {
        const created = await createCharacter(payload);
        await syncSpells(created.id);
        navigate(`/dashboard/characters/${created.id}/inventory-setup`);
      }
    } catch (err) {
      setError(extractErrorMessage(err, "Could not save character. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) return null;

  return (
    <div className="character-form-page">
      <header className="character-form-page__header">
        <h1>{isEditMode ? `Edit ${character?.name ?? "character"}` : "Forge a new legend"}</h1>
        <p>Define your character's origin, attributes, and story.</p>
      </header>

      {error && (
        <p className="character-form-page__error" role="alert">
          {error}
        </p>
      )}

      <form onSubmit={handleSubmit} noValidate>
        <section className="character-form-page__section">
          <h2>Identity</h2>
          <div className="character-form-page__grid">
            <TextField
              id="name"
              name="name"
              label="Full name"
              hideLabel={false}
              value={values.name}
              onChange={handleChange}
              required
            />
            <Select
              id="raceId"
              name="raceId"
              label="Race"
              options={races}
              value={values.raceId}
              onChange={handleChange}
              required
            />
            <Select
              id="classId"
              name="classId"
              label="Class"
              options={classes}
              value={values.classId}
              onChange={handleChange}
              required
            />
            <TextField
              id="level"
              name="level"
              type="number"
              min="1"
              label="Level"
              hideLabel={false}
              value={values.level}
              onChange={handleChange}
              required
            />
            <div className="character-form-page__computed-ac">
              <span className="character-form-page__computed-ac-label">Armor Class</span>
              <span className="character-form-page__computed-ac-value">
                {10 + getModifier(values.dexterity)}
              </span>
              <span className="character-form-page__computed-ac-hint">10 + Dexterity modifier</span>
            </div>
          </div>
        </section>

        <section className="character-form-page__section">
          <h2>Attributes</h2>
          <p className="character-form-page__hint">
            Distribute {TOTAL_POINTS} points across your attributes.
          </p>
          <StatAllocator
            stats={ATTRIBUTES}
            values={values}
            remainingPoints={remainingPoints}
            onIncrement={incrementStat}
            onDecrement={decrementStat}
            min={STAT_MIN}
            max={STAT_MAX}
          />
        </section>

        {canHaveSpells && (
          <section className="character-form-page__section">
            <h2>Spells</h2>
            <p className="character-form-page__hint">
              {selectedClassName} can learn spells. Choose as many as you like.
            </p>
            <MultiSelectList
              label="Known spells"
              options={spells}
              selectedIds={selectedSpellIds}
              onToggle={toggleSpell}
              getBadge={(spell) => (spell.level === 0 ? "Cantrip" : `Level ${spell.level}`)}
            />
          </section>
        )}

        <section className="character-form-page__section">
          <h2>Background</h2>
          <div className="character-form-page__stack">
            <TextArea
              id="description"
              name="description"
              label="Description"
              placeholder="Appearance, personality, notable traits…"
              value={values.description}
              onChange={handleChange}
            />
            <TextArea
              id="history"
              name="history"
              label="History"
              placeholder="Where they came from, what drives them…"
              value={values.history}
              onChange={handleChange}
            />
          </div>
        </section>

        {isEditMode && character && (
          <section className="character-form-page__section">
            <h2>Inventory</h2>
            <InventoryEditor
              characterId={id}
              inventory={character.inventory}
              weapons={weapons}
              armors={armors}
              objects={objects}
              onUpdate={setCharacter}
            />
          </section>
        )}

        <div className="character-form-page__actions">
          <Button
            type="button"
            className="character-form-page__cancel"
            onClick={() => navigate(isEditMode ? `/dashboard/characters/${id}` : "/dashboard/characters")}
          >
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} loadingText="Saving…">
            {isEditMode ? "Save changes" : "Forge character"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CharacterFormPage;