import { useEffect, useRef, useState } from "react";
import "./Select.scss";

function RichSelect({ id, name, label, options, value, onChange, required }) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef(null);
  const listRef = useRef(null);

  const selectedOption = options.find((option) => option.id === value);

  useEffect(() => {
    function handleClickOutside(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const openList = () => {
    setIsOpen(true);
    const currentIndex = options.findIndex((option) => option.id === value);
    setActiveIndex(currentIndex >= 0 ? currentIndex : 0);
  };

  const selectOption = (option) => {
    onChange({ target: { name, value: option.id } });
    setIsOpen(false);
  };

  const handleTriggerKeyDown = (event) => {
    if (event.key === "ArrowDown" || event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      openList();
    }
  };

  const handleListKeyDown = (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveIndex((prev) => Math.min(prev + 1, options.length - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveIndex((prev) => Math.max(prev - 1, 0));
    } else if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      if (options[activeIndex]) selectOption(options[activeIndex]);
    } else if (event.key === "Escape") {
      setIsOpen(false);
    } else if (event.key === "Home") {
      event.preventDefault();
      setActiveIndex(0);
    } else if (event.key === "End") {
      event.preventDefault();
      setActiveIndex(options.length - 1);
    }
  };

  return (
    <div className="rich-select" ref={containerRef}>
      <span className="rich-select__label" id={`${id}-label`}>
        {label}
      </span>

      <button
        type="button"
        id={id}
        className="rich-select__trigger"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-labelledby={`${id}-label ${id}`}
        onClick={() => (isOpen ? setIsOpen(false) : openList())}
        onKeyDown={handleTriggerKeyDown}
      >
        {selectedOption ? (
          <span className="rich-select__trigger-value">{selectedOption.name}</span>
        ) : (
          <span className="rich-select__placeholder">Choose {label.toLowerCase()}</span>
        )}
        <span className="rich-select__chevron" aria-hidden="true">
          ▾
        </span>
      </button>

      {/* Campo oculto para que required/validación de formulario nativa siga funcionando */}
      <input type="hidden" name={name} value={value ?? ""} required={required} />

      {isOpen && (
        <ul
          className="rich-select__list"
          role="listbox"
          aria-labelledby={`${id}-label`}
          ref={listRef}
          tabIndex={-1}
          onKeyDown={handleListKeyDown}
        >
          {options.map((option, index) => (
            <li
              key={option.id}
              role="option"
              aria-selected={option.id === value}
              className={
                "rich-select__option" +
                (index === activeIndex ? " rich-select__option--active" : "") +
                (option.id === value ? " rich-select__option--selected" : "")
              }
              onMouseEnter={() => setActiveIndex(index)}
              onClick={() => selectOption(option)}
            >
              <span className="rich-select__option-name">{option.name}</span>
              {option.description && (
                <span className="rich-select__option-description">{option.description}</span>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default RichSelect;