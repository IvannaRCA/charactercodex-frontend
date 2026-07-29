import "./Select.scss";

function Select({ id, label, options, ...selectProps }) {
  return (
    <div className="select-field">
      <label htmlFor={id} className="select-field__label">
        {label}
      </label>
      <select id={id} {...selectProps}>
        <option value="" disabled>
          Choose {label.toLowerCase()}
        </option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.name}
          </option>
        ))}
      </select>
    </div>
  );
}

export default Select;