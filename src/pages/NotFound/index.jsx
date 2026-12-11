import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import PageTitle from "../../components/shared/PageTitle";

function NotFound() {
  const { t } = useTranslation();

  return (
    <section className="container page-offset text-center">
      <PageTitle title={t("pages.notFound.title")} />
      <h1>404</h1>
      <h2>{t("pages.notFound.title")}</h2>
      <p>{t("pages.notFound.description")}</p>
      <Link to="/" className="primary-btn">
        {t("pages.notFound.backHome")}
      </Link>
    </section>
  );
}

export default NotFound;
