import { Link, useLocation } from "react-router-dom";
import AuthCard from "../../components/AuthCard/AuthCard";
import TextField from "../../components/TextField/TextField";
import Button from "../../components/Button/Button";
import { useForm } from "../../hooks/useForm";
import { useAuth } from "../../context/AuthContext";
import "./LoginPage.scss";

function LoginPage() {
  const location = useLocation();
  const { values, handleChange } = useForm({ email: "", password: "" });
  const { login, error, isSubmitting } = useAuth();

  const successMessage = location.state?.registered
    ? "Account created. Enter your credentials to continue."
    : null;

  const handleSubmit = (event) => {
    event.preventDefault();
    login(values);
  };

  return (
    <AuthCard
      title="Character Codex"
      tagline="Archive your legend"
      error={error}
      footer={
        <>
          New adventurer? <Link to="/register">Create account</Link>
        </>
      }
    >
      {successMessage && (
        <p className="login-success" role="status">
          {successMessage}
        </p>
      )}
      <form className="login-form" onSubmit={handleSubmit} noValidate>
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
          label="Password"
          autoComplete="current-password"
          value={values.password}
          onChange={handleChange}
          required
        />

        <div className="login-form__row">
          <label className="login-form__remember">
            <input type="checkbox" name="rememberMe" />
            <span>Remember me</span>
          </label>
          <Link to="/forgot-password" className="login-form__link">
            Lost access?
          </Link>
        </div>

        <Button type="submit" isLoading={isSubmitting} loadingText="Entering…">
          Enter the Codex
        </Button>
      </form>
    </AuthCard>
  );
}

export default LoginPage;
