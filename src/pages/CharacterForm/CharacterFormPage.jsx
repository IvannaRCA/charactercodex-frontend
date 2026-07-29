import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm } from "../../hooks/useForm";
import { getRaces, getClasses } from "../../api/apiCatalog";
import { createCharacter } from "../../api/apiCharacter";
import { extractErrorMessage } from "../../utils/extractErrorMessage";
import TextField from "../../components/TextField/TextField";
import TextArea from "../../components/TextArea/TextArea";
import Select from "../../components/Select/Select";
import Button from "../../components/Button/Button";
import "./CharacterFormPage.scss";

const ATTRIBUTES = [
  { name: "strength", label: "Strength" },
  { name: "constitution", label: "Constitution" },
  { name: "dexterity", label: "Dexterity" },
  { name: "intelligence", label: "Intelligence" },
  { name: "wisdom", label: "Wisdom" },
  { name: "charisma", label: "Charisma" },
];

function CharacterFormPage() {
  const navigate = useNavigate();
  const { values, handleChange } = useForm({
    name: "",
    level: 1,
    armorClass: 10,
    raceId: "",
    classId: "",
    strength: 10,
    constitution: 10,
    dexterity: 10,
    intelligence: 10,
    wisdom: 10,
    charisma: 10,
    description: "",
    history: "",
  });

  const [races, setRaces] = useState([]);
  const [classes, setClasses] = useState([]);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    Promise.all([getRaces(), getClasses()])
      .then(([raceList, classList]) => {
        setRaces(raceList);
        setClasses(classList);
      })
      .catch(() => setError("Could not load races and classes. Please refresh."));
  }, []);

  const handleSubmit = async (event) => {
    event.preventDefault();
    setError("");
    setIsSubmitting(true);

    try {
      const created = await createCharacter({
        ...values,
        level: Number(values.level),
        armorClass: Number(values.armorClass),
        strength: Number(values.strength),
        constitution: Number(values.constitution),
        dexterity: Number(values.dexterity),
        intelligence: Number(values.intelligence),
        wisdom: Number(values.wisdom),
        charisma: Number(values.charisma),
      });
      navigate(`/dashboard/characters/${created.id}`);
    } catch (err) {
      setError(extractErrorMessage(err, "Could not create character. Please try again."));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="character-form-page">
      <header className="character-form-page__header">
        <h1>Forge a new legend</h1>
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
            <TextField
              id="armorClass"
              name="armorClass"
              type="number"
              min="0"
              label="Armor Class"
              hideLabel={false}
              value={values.armorClass}
              onChange={handleChange}
              required
            />
          </div>
        </section>

        <section className="character-form-page__section">
          <h2>Attributes</h2>
          <div className="character-form-page__attributes">
            {ATTRIBUTES.map((attr) => (
              <TextField
                key={attr.name}
                id={attr.name}
                name={attr.name}
                type="number"
                min="1"
                max="30"
                label={attr.label}
                hideLabel={false}
                value={values[attr.name]}
                onChange={handleChange}
                required
              />
            ))}
          </div>
        </section>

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

        <div className="character-form-page__actions">
          <Button
            type="button"
            className="character-form-page__cancel"
            onClick={() => navigate("/dashboard/characters")}
          >
            Cancel
          </Button>
          <Button type="submit" isLoading={isSubmitting} loadingText="Forging…">
            Forge character
          </Button>
        </div>
      </form>
    </div>
  );
}

export default CharacterFormPage;