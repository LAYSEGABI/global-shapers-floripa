import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

// Estrutura comum a todas as rotas: Navbar fixa, conteúdo da rota e Footer.
// showNavbar={false}: para páginas com header próprio (ex.: Foco no Debate).
// showFooter={false}: para páginas com rodapé próprio (ex.: Foco no Debate).
// O ScrollManager fica no App, fora dos layouts.
export default function Layout({ showNavbar = true, showFooter = true }) {
  return (
    <>
      {showNavbar && <Navbar />}
      <main>
        <Outlet />
      </main>
      {showFooter && <Footer />}
    </>
  );
}
