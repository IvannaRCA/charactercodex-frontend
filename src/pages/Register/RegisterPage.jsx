import { Link } from "react-router-dom";
import AuthCard from "../../components/AuthCard/AuthCard";
import TextField from "../../components/TextField/TextField";
import Button from "../../components/Button/Button";
import { useForm } from "../../hooks/useForm";
import { useAuth } from "../../context/AuthContext";
import { useValidation } from "../../hooks/useValidation";
import "./RegisterPage.scss";

function RegisterPage() {
  const { values, handleChange } = useForm({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const { register, error, isSubmitting } = useAuth();
  const [validationError, setValidationError] = useValidation(values);

  const handleSubmit = (event) => {
    event.preventDefault();

    if (values.password !== values.confirmPassword) {
      setValidationError("Passwords do not match.");
      return;
    }

    setValidationError("");
    register({
      name: values.name,
      email: values.email,
      password: values.password,
    });
  };

  return (
    <AuthCard
      title="Character Codex"
      tagline="Begin your legend"
      error={validationError || error}
      footer={
        <>
          Already an adventurer? <Link to="/login">Sign in</Link>
        </>
      }
    >
      <form className="register-form" onSubmit={handleSubmit} noValidate>
        <TextField
          id="name"
          name="name"
          type="text"
          label="Your name"
          autoComplete="name"
          value={values.name}
          onChange={handleChange}
          required
        />
        <TextField
          id="email"
          name="email"
          type="email"
          label="Email address"
          autoComplete="email"
          value={values.email}
          onChange={handleChange}
          required
        />
        <TextField
          id="password"
          name="password"
          type="password"
          label="Secret key"
          autoComplete="new-password"
          minLength={8}
          value={values.password}
          onChange={handleChange}
          required
        />
        <TextField
          id="confirmPassword"
          name="confirmPassword"
          type="password"
          label="Confirm secret key"
          autoComplete="new-password"
          value={values.confirmPassword}
          onChange={handleChange}
          required
        />

        <Button type="submit" isLoading={isSubmitting} loadingText="Creating account…">
          Create account
        </Button>
      </form>
    </AuthCard>
  );
}

export default RegisterPage;