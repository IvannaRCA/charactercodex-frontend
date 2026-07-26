import { useAuth } from "../../context/AuthContext";
import { useForm } from "../../hooks/useForm";
import TextField from "../TextField/TextField";
import Button from "../Button/Button";
import "./EditProfileForm.scss";

function EditProfileForm({ onCancel, onSuccess }) {
  const { user, updateProfile, error, isSubmitting } = useAuth();
  const { values, handleChange } = useForm({
    name: user?.name ?? "",
    email: user?.email ?? "",
  });

  const handleSubmit = async (event) => {
    event.preventDefault();
    try {
      await updateProfile(values);
      onSuccess();
    } catch {
      // el error ya queda expuesto vía useAuth().error
    }
  };

  return (
    <form className="edit-profile-form" onSubmit={handleSubmit} noValidate>
      {error && (
        <p className="edit-profile-form__error" role="alert">
          {error}
        </p>
      )}

      <TextField
        id="edit-name"
        name="name"
        type="text"
        label="Name"
        value={values.name}
        onChange={handleChange}
        required
      />
      <TextField
        id="edit-email"
        name="email"
        type="email"
        label="Email address"
        value={values.email}
        onChange={handleChange}
        required
      />

      <div className="edit-profile-form__actions">
        <Button
          type="button"
          onClick={onCancel}
          className="edit-profile-form__cancel"
        >
          Cancel
        </Button>
        <Button type="submit" isLoading={isSubmitting} loadingText="Saving…">
          Save changes
        </Button>
      </div>
    </form>
  );
}

export default EditProfileForm;