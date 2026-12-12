import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import ScrollManager from "./components/ScrollManager/ScrollManager";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectEcoTrilhas from "./pages/ProjectEcoTrilhas";
import ProjectFocoNoDebate from "./pages/ProjectFocoNoDebate";
import ProjectShapersLab from "./pages/ProjectShapersLab";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      {/* Fora dos layouts: assim ele não reinicia ao trocar de um layout para outro */}
      <ScrollManager />
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="projetos">
            <Route index element={<Projects />} />
            <Route path="ecotrilhas" element={<ProjectEcoTrilhas />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>

        {/* Páginas com header próprio: usam o Footer do site, mas não a Navbar */}
        <Route element={<Layout showNavbar={false} />}>
          <Route path="projetos/shapers-lab" element={<ProjectShapersLab />} />
        </Route>

        {/* Header e rodapé próprios: sem a Navbar e sem o Footer do site */}
        <Route element={<Layout showNavbar={false} showFooter={false} />}>
          <Route path="projetos/foco-no-debate" element={<ProjectFocoNoDebate />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
