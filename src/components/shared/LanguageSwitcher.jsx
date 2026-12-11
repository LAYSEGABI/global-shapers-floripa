import { useTranslation } from "react-i18next";
import FlagPT from "../../assets/Flags/bandeira-do-brasil.jpg";
import FlagEN from "../../assets/Flags/estados-unidos.jpg";
import FlagES from "../../assets/Flags/espanha.png";
import "./LanguageSwitcher.css";

const LANGUAGES = [
  { code: "pt", title: "Português", flag: FlagPT, alt: "PT" },
  { code: "en", title: "English", flag: FlagEN, alt: "EN" },
  { code: "es", title: "Español", flag: FlagES, alt: "ES" },
];

// Bandeiras de troca de idioma. Usado na Navbar do site e no header do Foco no Debate.
// onChange: chamado depois de trocar o idioma (ex.: a Navbar fecha o menu no celular).
export default function LanguageSwitcher({ className = "", onChange }) {
  const { i18n } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
    onChange?.(lng);
  };

  return (
    <div className={`language-switcher ${className}`.trim()}>
      {LANGUAGES.map(({ code, title, flag, alt }) => (
        <button
          key={code}
          type="button"
          onClick={() => changeLanguage(code)}
          title={title}
          className={i18n.language?.startsWith(code) ? "active-lang" : ""}
        >
          <img src={flag} alt={alt} />
        </button>
      ))}
    </div>
  );
}
