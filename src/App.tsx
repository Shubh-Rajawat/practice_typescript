import { BrowserRouter as Router } from "react-router-dom";
import "@/common/styles/input.css";
import "@/common/styles/checkbox.css";
import Public from "@/navigation/Public";
import Private from "@/navigation/Private";
import NotExist from "@/navigation/NotFound";
import { useContext, useEffect, useState } from "react";
import { LanguageContext } from "@/context/LanguageContext";
import { translations } from "@/internationalization";
import { ToastContainer } from "react-toastify";
import { CustomProvider } from "rsuite";
import "rsuite/dist/rsuite.min.css";
import "@/common/styles/scrollbar.styles.css";
import "@/App.less";
import { getStorage, setStorage } from "./utils/storage";
import { ThemeContext } from "./context/ThemeContext";
import { ThemeType } from "./types/Theme";
import { useNavigate } from "react-router-dom";
import TokenExpiryBanner from "./components/TokenExpiryBanner";

function LanguageUpdater() {
  const navigate = useNavigate();
  const { translation, setLanguage } = useContext(LanguageContext);

  useEffect(() => {
    const getLanguage = async () => {
      const language = (await getStorage("language")) || translation.default;
      if (language) {
        setLanguage(translations[language]);
        await setStorage(language, "language");
      }
    };
    getLanguage();
  }, [navigate, translation]);
  return null;
}

function App() {
  const [translation, setLanguage] = useState(translations["english"]);
  const [theme, setTheme] = useState<ThemeType>("light");

  useEffect(() => {
    const getTheme = async () => {
      const modifiedTheme = await getStorage("theme");
      if (modifiedTheme) {
        setTheme(modifiedTheme);
      }
    };
    getTheme();
  }, []);

  return (
    <>
      <CustomProvider theme={theme}>
        <ThemeContext.Provider value={{ theme, setTheme }}>
          <LanguageContext.Provider value={{ translation, setLanguage }}>
            <Router>
              <TokenExpiryBanner />
              <LanguageUpdater />
              <Public />
              <Private />
              <NotExist />
            </Router>
          </LanguageContext.Provider>
        </ThemeContext.Provider>
      </CustomProvider>
      <ToastContainer
        autoClose={3000}
        hideProgressBar={true}
        closeOnClick={true}
        pauseOnHover={true}
        draggable={true}
      />
    </>
  );
}

export default App;
