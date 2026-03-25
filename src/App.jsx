// import { ThemeProvider } from "./context/ThemeContext";
import { Route, Routes } from "react-router-dom";
import PortfolioPage from "./pages/PortfolioPage";
import Projects from "./pages/Projects";
import AboutPage from "./pages/About";
import ContactPage from "./pages/Contact";

const App = () => {
  return (
    <>
      {/* <ThemeProvider> */}
        {/* <PortfolioPage/> */}
        {/* <Projects/> */}
        <Routes>
          <Route path="/" element={<PortfolioPage/>}/>
          <Route path="/home" element={<PortfolioPage/>}/>
          <Route path="/projects" element={<Projects/>}/>
          <Route path="/about" element={<AboutPage/>}/>
          <Route path="/contact" element={<ContactPage/> }/>
        </Routes>
      {/* </ThemeProvider> */}
    </>
  );
};

export default App;
