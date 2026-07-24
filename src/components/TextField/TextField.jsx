import "./TextField.scss";

function TextField({ id, label, type = "text", ...inputProps }) {
  return (
    <div className="text-field">
      <label htmlFor={id} className="visually-hidden">
        {label}
      </label>
      <input id={id} type={type} placeholder={label} {...inputProps} />
    </div>
  );
}

export default TextField;