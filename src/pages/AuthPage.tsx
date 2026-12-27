import { useEffect, useRef, useState, type FormEvent } from "react";
import { Link, Navigate, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  AtSign,
  Eye,
  EyeOff,
  Lock,
  Smile,
  Sparkles,
} from "lucide-react";
import { Brand } from "../components/Brand";
import { Spinner } from "../components/Spinner";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { ApiError } from "../lib/api";
import { getCard } from "../../shared/cards";

interface AuthPageProps {
  mode: "login" | "register";
}

interface FieldErrors {
  username?: string;
  displayName?: string;
  password?: string;
}

const ART_CARDS = [
  { id: "c12", className: "auth-card--back" },
  { id: "c01", className: "auth-card--front" },
  { id: "c34", className: "auth-card--side" },
];

/** Only allow redirects to local app paths (never protocol-relative or absolute URLs). */
function safeRedirect(from: string | undefined): string {
  if (!from || !from.startsWith("/") || from.startsWith("//") || from.startsWith("/\\")) return "/lobby";
  if (from.startsWith("/login") || from.startsWith("/register")) return "/lobby";
  return from;
}

export function AuthPage({ mode }: AuthPageProps) {
  const isRegister = mode === "register";
  const { user, loading, login, register } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = safeRedirect((location.state as { from?: string } | null)?.from);

  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const firstFieldRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    document.title = isRegister ? "Create your account · Loreglow" : "Sign in · Loreglow";
    return () => {
      document.title = "Loreglow — Every picture keeps a secret";
    };
  }, [isRegister]);

  useEffect(() => {
    firstFieldRef.current?.focus();
    setErrors({});
    setFormError("");
    setPassword("");
  }, [mode]);

  if (!loading && user) {
    return <Navigate to={redirectTo} replace />;
  }

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!/^[a-zA-Z0-9_]{3,20}$/.test(username.trim())) {
      next.username = "Use 3–20 letters, numbers or underscores.";
    }
    if (isRegister) {
      const name = displayName.trim();
      if (name.length < 2) next.displayName = "Display name must be at least 2 characters.";
      else if (name.length > 24) next.displayName = "Display name must be 24 characters or fewer.";
    }
    if (isRegister) {
      if (password.length < 8) next.password = "Use at least 8 characters.";
      else if (password.length > 72) next.password = "Password must be 72 characters or fewer.";
    } else if (!password) {
      next.password = "Enter your password.";
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setFormError("");
    const found = validate();
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setSubmitting(true);
    try {
      if (isRegister) {
        await register({ username: username.trim(), displayName: displayName.trim(), password });
        notify("Welcome to the table! Your account is ready.", "success");
      } else {
        await login({ username: username.trim(), password });
        notify("Welcome back. The cards missed you.", "success");
      }
      navigate(redirectTo, { replace: true });
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.code === "USERNAME_TAKEN") {
          setErrors({ username: error.message });
        } else if (error.code === "INVALID_CREDENTIALS" || error.code === "VALIDATION") {
          setFormError(error.message);
        } else {
          setFormError(error.message);
        }
      } else {
        setFormError("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-page__glow auth-page__glow--one" aria-hidden="true" />
      <div className="auth-page__glow auth-page__glow--two" aria-hidden="true" />

      <div className="auth-shell">
        <aside className="auth-art" aria-hidden="true">
          <div className="auth-art__top">
            <Brand />
            <Link to="/" className="auth-art__back">
              <ArrowLeft size={15} /> Back to home
            </Link>
          </div>

          <div className="auth-art__stage">
            {ART_CARDS.map(({ id, className }) => (
              <div key={id} className={`auth-card ${className}`}>
                <img src={getCard(id).image} alt="" />
              </div>
            ))}
            <span className="auth-art__spark auth-art__spark--one" />
            <span className="auth-art__spark auth-art__spark--two" />
            <span className="auth-art__spark auth-art__spark--three" />
          </div>

          <div className="auth-art__quote">
            <span className="auth-art__quote-mark">“</span>
            <blockquote>
              The best clues live somewhere between <em>too obvious</em> and <em>too strange.</em>
            </blockquote>
            <p>— every Lorekeeper, eventually</p>
          </div>
        </aside>

        <section className="auth-panel">
          <div className="auth-panel__inner">
            <div className="auth-panel__mobile-brand">
              <Brand />
            </div>
            <span className="eyebrow eyebrow--plain">
              <Sparkles size={14} aria-hidden="true" />
              {isRegister ? "Pull up a chair" : "Welcome back"}
            </span>
            <h1>{isRegister ? "Join the table." : "Good to see you, Lorekeeper."}</h1>
            <p className="auth-panel__lead">
              {isRegister
                ? "One account keeps your tables, your history and your favourite rivalries in one place."
                : "Sign in to find your lobby, rejoin a table or catch up on your past games."}
            </p>

            <form className="auth-form" onSubmit={handleSubmit} noValidate>
              {formError && (
                <div className="form-alert" role="alert">
                  {formError}
                </div>
              )}

              {isRegister && (
                <div className={`field ${errors.displayName ? "has-error" : ""}`}>
                  <label htmlFor="displayName">Display name</label>
                  <div className="field__control">
                    <Smile size={18} aria-hidden="true" />
                    <input
                      ref={isRegister ? firstFieldRef : undefined}
                      id="displayName"
                      name="displayName"
                      type="text"
                      value={displayName}
                      onChange={(event) => {
                        setDisplayName(event.target.value);
                        if (errors.displayName) setErrors((e) => ({ ...e, displayName: undefined }));
                      }}
                      placeholder="How friends will see you"
                      maxLength={32}
                      autoComplete="nickname"
                      aria-invalid={Boolean(errors.displayName)}
                      aria-describedby={errors.displayName ? "displayName-error" : undefined}
                    />
                  </div>
                  {errors.displayName ? (
                    <p className="field__error" id="displayName-error">
                      {errors.displayName}
                    </p>
                  ) : (
                    <p className="field__hint">Shown on tables and in the scoreboard.</p>
                  )}
                </div>
              )}

              <div className={`field ${errors.username ? "has-error" : ""}`}>
                <label htmlFor="username">Username</label>
                <div className="field__control">
                  <AtSign size={18} aria-hidden="true" />
                  <input
                    ref={isRegister ? undefined : firstFieldRef}
                    id="username"
                    name="username"
                    type="text"
                    value={username}
                    onChange={(event) => {
                      setUsername(event.target.value);
                      if (errors.username) setErrors((e) => ({ ...e, username: undefined }));
                    }}
                    placeholder={isRegister ? "e.g. moonboat_mira" : "Your username"}
                    autoComplete="username"
                    autoCapitalize="none"
                    spellCheck={false}
                    maxLength={24}
                    aria-invalid={Boolean(errors.username)}
                    aria-describedby={errors.username ? "username-error" : undefined}
                  />
                </div>
                {errors.username && (
                  <p className="field__error" id="username-error">
                    {errors.username}
                  </p>
                )}
              </div>

              <div className={`field ${errors.password ? "has-error" : ""}`}>
                <label htmlFor="password">Password</label>
                <div className="field__control">
                  <Lock size={18} aria-hidden="true" />
                  <input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(event) => {
                      setPassword(event.target.value);
                      if (errors.password) setErrors((e) => ({ ...e, password: undefined }));
                    }}
                    placeholder={isRegister ? "At least 8 characters" : "Your password"}
                    autoComplete={isRegister ? "new-password" : "current-password"}
                    maxLength={72}
                    aria-invalid={Boolean(errors.password)}
                    aria-describedby={errors.password ? "password-error" : undefined}
                  />
                  <button
                    type="button"
                    className="field__toggle"
                    onClick={() => setShowPassword((visible) => !visible)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="field__error" id="password-error">
                    {errors.password}
                  </p>
                )}
              </div>

              <button type="submit" className="btn btn--primary btn--lg auth-form__submit" disabled={submitting}>
                {submitting ? (
                  <>
                    <Spinner size={18} label={isRegister ? "Creating account" : "Signing in"} />
                    {isRegister ? "Setting your place…" : "Opening the door…"}
                  </>
                ) : (
                  <>
                    {isRegister ? "Create my account" : "Sign in"}
                    <ArrowRight size={18} aria-hidden="true" />
                  </>
                )}
              </button>
            </form>

            <p className="auth-switch">
              {isRegister ? "Already have an account?" : "New around here?"}{" "}
              <Link to={isRegister ? "/login" : "/register"} state={location.state}>
                {isRegister ? "Sign in" : "Create an account"}
              </Link>
            </p>

            <p className="auth-panel__note">
              <Lock size={13} aria-hidden="true" />
              Accounts live on this game server only. No emails, no tracking, just cards.
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
