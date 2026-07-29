import "./TextField.scss";

function TextField({ id, label, type = "text", hideLabel = true, ...inputProps }) {
  return (
    <div className="text-field">
      <label htmlFor={id} className={hideLabel ? "visually-hidden" : "text-field__label"}>
        {label}
      </label>
      <input id={id} type={type} placeholder={label} {...inputProps} />
    </div>
  );
}

export default TextField;