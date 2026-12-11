import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout/Layout";
import Home from "./pages/Home";
import Projects from "./pages/Projects";
import ProjectEcoTrilhas from "./pages/ProjectEcoTrilhas";
import ProjectFocoNoDebate from "./pages/ProjectFocoNoDebate";
import ProjectShapersLab from "./pages/ProjectShapersLab";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />

          <Route path="projetos">
            <Route index element={<Projects />} />
            <Route path="ecotrilhas" element={<ProjectEcoTrilhas />} />
            <Route path="foco-no-debate" element={<ProjectFocoNoDebate />} />
            <Route path="shapers-lab" element={<ProjectShapersLab />} />
          </Route>

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
