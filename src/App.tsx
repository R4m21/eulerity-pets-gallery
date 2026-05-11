import { BrowserRouter, Route, Routes } from "react-router-dom";
import GalleryPage from "./pages/GalleryPage";
import PetDetailPage from "./pages/PetDetailPage";
import AboutPage from "./pages/AboutPage";
import NotFoundPage from "./pages/NotFoundPage";
import Navbar from "./components/Navbar";
import { ThemeProvider } from "styled-components";
import { GlobalStyle, theme } from "./styles/theme";
import AppProvider from "./context/Appcontext";
import "./App.css";

function App() {
  return (
    <>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <AppProvider>
          <BrowserRouter>
            <Navbar />
            <Routes>
              <Route path="/" element={<GalleryPage />} />
              <Route path="/pets/:id" element={<PetDetailPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/*" element={<NotFoundPage />} />
            </Routes>
          </BrowserRouter>
        </AppProvider>
      </ThemeProvider>
    </>
  );
}

export default App;
