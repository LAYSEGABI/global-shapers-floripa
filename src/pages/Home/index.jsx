import Hero from "../../components/Hero/Hero";
import LanguageExchange from "../../components/LanguageExchange/LanguageExchange";
import AboutGlobal from "../../components/AboutGlobal/AboutGlobal";
import AboutFloripa from "../../components/AboutFloripa/AboutFloripa";
import Community from "../../components/Community/Community";
import Projects from "../../components/Projects/Projects";
import Events from "../../components/Events/Events";
import Support from "../../components/Support/Support";
import CommunityActions from "../../components/CommunityActions/CommunityActions";
import JoinUs from "../../components/JoinUs/JoinUs";

// Navbar e Footer vêm do Layout (src/components/Layout).
// Sem <title> aqui: a Home usa o título do index.html.
function Home() {
  return (
    <>
      <Hero />
      <AboutGlobal />
      <AboutFloripa />
      <Community />
      <Projects />
      <LanguageExchange />
      <Events />
      <JoinUs />
      <Support />
      <CommunityActions />
    </>
  );
}

export default Home;
