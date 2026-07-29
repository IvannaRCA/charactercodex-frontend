import "./TextArea.scss";

function TextArea({ id, label, ...textareaProps }) {
  return (
    <div className="textarea-field">
      <label htmlFor={id} className="textarea-field__label">
        {label}
      </label>
      <textarea id={id} {...textareaProps} />
    </div>
  );
}

export default TextArea;