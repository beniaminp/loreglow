import { Link } from "react-router-dom";
import { ArrowLeft, MoonStar } from "lucide-react";
import { Brand } from "../components/Brand";
import { useI18n } from "../i18n/LanguageContext";

export function NotFoundPage() {
  const { t } = useI18n();
  return (
    <div className="not-found">
      <Brand />
      <div className="not-found__card">
        <MoonStar size={34} aria-hidden="true" />
        <p className="not-found__code">404</p>
        <h1>{t("This card is missing from the deck.")}</h1>
        <p>{t("The page you were looking for has drifted off into someone else's clue.")}</p>
        <Link to="/" className="btn btn--primary">
          <ArrowLeft size={16} aria-hidden="true" /> {t("Back to the table")}
        </Link>
      </div>
    </div>
  );
}
