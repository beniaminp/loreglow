import { useEffect, useState, type ReactNode } from "react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { BookOpen, History, Images, LogOut, Sparkles, Users } from "lucide-react";
import { SEAT_THEMES } from "../../shared/cards";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";
import { useI18n } from "../i18n/LanguageContext";
import { Brand } from "./Brand";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { initials } from "../lib/format";

export function SiteFooter() {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <div className="site-footer__brand">
          <Brand compact />
          <p>
            {t(
              "An original story-weaving party game for game nights near and far. Every rule, name and illustration in Loreglow is original to this project.",
            )}
          </p>
        </div>
        <div className="site-footer__links">
          <NavLink to="/cards">{t("Card gallery")}</NavLink>
          <NavLink to="/rules">{t("How to play")}</NavLink>
          <a href="https://github.com/beniaminp/loreglow" target="_blank" rel="noreferrer noopener">
            {t("Source code")}
          </a>
          <span>{t("Made for playing together.")}</span>
        </div>
      </div>
    </footer>
  );
}

export function AppShell({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  const { user, logout } = useAuth();
  const { notify } = useToast();
  const { t } = useI18n();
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
      notify(t("You're signed out. See you at the next game night!"), "success");
      navigate("/");
    } catch {
      notify(t("Couldn't sign out cleanly, but your session was cleared on this device."), "info");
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
          <nav className="site-nav" aria-label={t("Main navigation")}>
            {user ? (
              <>
                <NavLink to="/lobby" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <Users size={17} aria-hidden="true" />
                  <span>{t("Lobby")}</span>
                </NavLink>
                <NavLink to="/cards" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <Images size={17} aria-hidden="true" />
                  <span>{t("Cards")}</span>
                </NavLink>
                <NavLink to="/history" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <History size={17} aria-hidden="true" />
                  <span>{t("History")}</span>
                </NavLink>
                <NavLink to="/rules" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <BookOpen size={17} aria-hidden="true" />
                  <span>{t("How to play")}</span>
                </NavLink>
              </>
            ) : (
              <>
                <NavLink to="/cards" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <Images size={17} aria-hidden="true" />
                  <span>{t("Cards")}</span>
                </NavLink>
                <NavLink to="/rules" className={({ isActive }) => `site-nav__link ${isActive ? "is-active" : ""}`}>
                  <BookOpen size={17} aria-hidden="true" />
                  <span>{t("How to play")}</span>
                </NavLink>
              </>
            )}
          </nav>
          <div className="site-header__account">
            <LanguageSwitcher compact />
            {user ? (
              <>
                <div className="user-chip" title={t("Signed in as @{username}", { username: user.username })}>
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
                  aria-label={t("Sign out")}
                  title={t("Sign out")}
                >
                  <LogOut size={17} />
                </button>
              </>
            ) : (
              <>
                <NavLink to="/login" className="btn btn--ghost btn--sm">
                  {t("Sign in")}
                </NavLink>
                <NavLink to="/register" className="btn btn--primary btn--sm">
                  <Sparkles size={15} aria-hidden="true" />
                  {t("Create account")}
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
