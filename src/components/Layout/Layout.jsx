import { Outlet } from "react-router-dom";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
import ScrollManager from "../ScrollManager/ScrollManager";

// Estrutura comum a todas as rotas: Navbar fixa, conteúdo da rota e Footer.
export default function Layout() {
  return (
    <>
      <ScrollManager />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
