import "./MultiSelectList.scss";

function MultiSelectList({ label, options, selectedIds, onToggle, getBadge }) {
  return (
    <div className="multi-select-list">
      <span className="multi-select-list__label">{label}</span>
      <ul role="group" aria-label={label}>
        {options.map((option) => {
          const isSelected = selectedIds.includes(option.id);
          return (
            <li key={option.id}>
              <button
                type="button"
                className={
                  "multi-select-list__option" +
                  (isSelected ? " multi-select-list__option--selected" : "")
                }
                aria-pressed={isSelected}
                onClick={() => onToggle(option.id)}
              >
                <span className="multi-select-list__checkbox" aria-hidden="true">
                  {isSelected ? "✓" : ""}
                </span>
                <span className="multi-select-list__content">
                  <span className="multi-select-list__name-row">
                    <span className="multi-select-list__name">{option.name}</span>
                    {getBadge && (
                      <span className="multi-select-list__badge">{getBadge(option)}</span>
                    )}
                  </span>
                  {option.description && (
                    <span className="multi-select-list__description">
                      {option.description}
                    </span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default MultiSelectList;