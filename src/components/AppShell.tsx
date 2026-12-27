import { useEffect, useState, type ReactNode } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, History, Images, LogOut, Sparkles, Users } from "lucide-react";
import { SEAT_THEMES } from "../../shared/cards";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { Brand } from "./Brand";
import { initials } from "../lib/format";

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Brand compact />
          <p>
            An original story-weaving party game for game nights near and far. Every rule, name and
            illustration in Loreglow is original to this project.
          </p>
        </div>
        <div className="site-footer__links">
          <NavLink to="/cards">Card gallery</NavLink>
          <NavLink to="/rules">How to play</NavLink>
          <a href="https://github.com/beniaminp/loreglow" target="_blank" rel="noreferrer noopener">
            Source code
          </a>
          <span>Made for playing together.</span>
        </div>
      </div>
    </footer>
  );
}

export function AppShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  const { user, logout } = useAuth();
  const { notify } = useToast();
  const navigate = useNavigate();
  const location = useLocation();
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [location.pathname]);

  const handleLogout = async () => {
    setLoggingOut(true);
    try {
      await logout();
      notify("You're signed out. See you at the next game night!", "success");
      navigate("/");
    } catch {
      notify("Couldn't sign out cleanly, but your session was cleared on this device.", "info");
      navigate("/");
    } finally {
      setLoggingOut(false);
    }
  };

  const theme = user ? SEAT_THEMES[user.id % SEAT_THEMES.length] : SEAT_THEMES[0];

  return (
    <div className="app-shell">
      <header className="site-header">
        <div className={`container site-header__inner ${wide ? "container--wide" : ""}`}>
          <Brand to={user ? "/lobby" : "/"} />
          <nav className="site-nav" aria-label="Main navigation">
            {user ? (
              <>
                <NavLink to="/lobby" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <Users size={17} aria-hidden="true" />
                  <span>Lobby</span>
                </NavLink>
                <NavLink to="/cards" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <Images size={17} aria-hidden="true" />
                  <span>Cards</span>
                </NavLink>
                <NavLink to="/history" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <History size={17} aria-hidden="true" />
                  <span>History</span>
                </NavLink>
                <NavLink to="/rules" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <BookOpen size={17} aria-hidden="true" />
                  <span>How to play</span>
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/cards" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <Images size={17} aria-hidden="true" />
                  <span>Cards</span>
                </NavLink>
                <NavLink to="/rules" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <BookOpen size={17} aria-hidden="true" />
                  <span>How to play</span>
                </NavLink>
              </>
            )}
          </nav>
          <div className="site-header__account">
            {user ? (
              <>
                <div className="user-chip" title={`Signed in as @${user.username}`}>
                  <span className="user-chip__avatar" style={{ background: theme.color }}>
                    {initials(user.displayName)}
                  </span>
                  <span className="user-chip__name">{user.displayName}</span>
                </div>
                <button
                  type="button"
                  className="icon-button icon-button--bordered"
                  onClick={handleLogout}
                  disabled={loggingOut}
                  aria-label="Sign out"
                  title="Sign out"
                >
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn btn--ghost btn--sm">
                  Sign in
                </NavLink>
                <NavLink to="/register" className="btn btn--primary btn--sm">
                  <Sparkles size={15} aria-hidden="true" />
                  Create account
                </NavLink>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="app-main">{children}</main>
      <SiteFooter />
    </div>
  );
}
